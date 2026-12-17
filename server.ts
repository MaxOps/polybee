import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  fromGoogleTranslateCode,
  toGoogleTranslateCode,
} from './src/lib/languages.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const GOOGLE_TRANSLATE_ENDPOINT =
  'https://translate.googleapis.com/translate_a/single';

interface GoogleTranslateResult {
  translation: string;
  detectedSourceCode: string;
}

function splitTextIntoChunks(text: string, maxLen = 3800): string[] {
  if (text.length <= maxLen) return [text];
  const chunks: string[] = [];
  let remaining = text;
  while (remaining.length > maxLen) {
    let splitAt = remaining.lastIndexOf('\n', maxLen);
    if (splitAt < maxLen * 0.4) {
      splitAt = remaining.lastIndexOf(' ', maxLen);
    }
    if (splitAt < maxLen * 0.4) {
      splitAt = maxLen;
    } else {
      splitAt += 1;
    }
    chunks.push(remaining.slice(0, splitAt));
    remaining = remaining.slice(splitAt);
  }
  if (remaining.length > 0) chunks.push(remaining);
  return chunks;
}

async function callGoogleTranslate(
  text: string,
  sourceCode: string,
  targetCode: string
): Promise<GoogleTranslateResult> {
  const params = new URLSearchParams({
    client: 'gtx',
    sl: sourceCode,
    tl: targetCode,
    dt: 't',
    q: text,
  });

  const response = await fetch(GOOGLE_TRANSLATE_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
      'User-Agent': 'Mozilla/5.0',
    },
    body: params.toString(),
  });

  if (!response.ok) {
    throw new Error(`Google Translate returned status ${response.status}`);
  }

  const data = (await response.json()) as unknown[];
  const segments = Array.isArray(data?.[0]) ? data[0] : [];
  const translation = segments
    .map((seg) => (Array.isArray(seg) && typeof seg[0] === 'string' ? seg[0] : ''))
    .join('');
  const detectedSourceCode =
    typeof data?.[2] === 'string' ? data[2].trim() : '';

  return { translation, detectedSourceCode };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/detect-language', async (req, res) => {
    const rawText = req.body?.text;
    if (typeof rawText !== 'string' || !rawText.trim()) {
      res.status(400).json({ error: 'Text is required.' });
      return;
    }

    const text = rawText.trim().slice(0, 1000);
    try {
      const result = await callGoogleTranslate(text, 'auto', 'en');
      const language = result.detectedSourceCode
        ? fromGoogleTranslateCode(result.detectedSourceCode)
        : '';
      res.json({ language });
    } catch (err) {
      console.error('[detect-language]', err);
      res.status(502).json({ error: 'Language detection failed.' });
    }
  });

  app.post('/api/translate', async (req, res) => {
    const rawText = req.body?.text;
    const rawSource = req.body?.sourceLanguage;
    const rawTarget = req.body?.targetLanguage;

    if (typeof rawText !== 'string' || !rawText.trim()) {
      res.status(400).json({ error: 'Selected text is required.' });
      return;
    }
    if (typeof rawSource !== 'string' || !rawSource.trim()) {
      res.status(400).json({ error: 'Source language is required.' });
      return;
    }
    if (typeof rawTarget !== 'string' || !rawTarget.trim()) {
      res.status(400).json({ error: 'Target language is required.' });
      return;
    }

    const text = rawText.slice(0, 8000);
    const sourceCode = toGoogleTranslateCode(rawSource) ?? 'auto';
    const targetCode = toGoogleTranslateCode(rawTarget);

    if (!targetCode || targetCode === 'auto') {
      res.status(400).json({
        error: `Unrecognized target language "${rawTarget.trim()}". Select a language from suggestions.`,
      });
      return;
    }

    try {
      const chunks = splitTextIntoChunks(text);
      const translatedParts: string[] = [];
      for (const chunk of chunks) {
        const result = await callGoogleTranslate(chunk, sourceCode, targetCode);
        translatedParts.push(result.translation);
      }

      const translation = translatedParts.join('').trim();
      if (!translation) {
        res.status(502).json({ error: 'Empty translation returned.' });
        return;
      }

      res.json({ translation });
    } catch (err) {
      console.error('[translate]', err);
      res.status(502).json({
        error: 'Google Translate request failed. Please try again.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
