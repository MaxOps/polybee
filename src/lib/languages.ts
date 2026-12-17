export interface LanguageOption {
  name: string;
  code: string;
  rtl?: boolean;
  aliases?: string[];
}

export const AVAILABLE_LANGUAGES: LanguageOption[] = [
  { name: 'English', code: 'en', aliases: ['eng'] },
  { name: 'Spanish', code: 'es', aliases: ['espanol', 'español', 'castilian'] },
  { name: 'French', code: 'fr', aliases: ['francais', 'français'] },
  { name: 'German', code: 'de', aliases: ['deutsch'] },
  { name: 'Italian', code: 'it', aliases: ['italiano'] },
  { name: 'Portuguese', code: 'pt', aliases: ['portugues', 'português'] },
  { name: 'Japanese', code: 'ja', aliases: ['nihongo', '日本語'] },
  { name: 'Chinese (Simplified)', code: 'zh-Hans', aliases: ['mandarin', 'chinese', '中文', '简体'] },
  { name: 'Chinese (Traditional)', code: 'zh-Hant', aliases: ['chinese', '繁體'] },
  { name: 'Chinese', code: 'zh', aliases: ['中文', 'mandarin', 'han'] },
  { name: 'Korean', code: 'ko', aliases: ['hangul', '한국어'] },
  { name: 'Tibetan', code: 'bo', aliases: ['bod', 'བོད་ཡིག', 'tib'] },
  { name: 'Arabic', code: 'ar', rtl: true, aliases: ['العربية'] },
  { name: 'Hebrew', code: 'he', rtl: true, aliases: ['עברית'] },
  { name: 'Russian', code: 'ru', aliases: ['русский', 'cyrillic'] },
  { name: 'Hindi', code: 'hi', aliases: ['हिन्दी', 'devanagari'] },
  { name: 'Sanskrit', code: 'sa', aliases: ['संस्कृतम्'] },
  { name: 'Nepali', code: 'ne', aliases: ['नेपाली'] },
  { name: 'Bengali', code: 'bn', aliases: ['bangla', 'বাংলা'] },
  { name: 'Tamil', code: 'ta', aliases: ['தமிழ்'] },
  { name: 'Telugu', code: 'te', aliases: ['తెలుగు'] },
  { name: 'Marathi', code: 'mr', aliases: ['मराठी'] },
  { name: 'Punjabi', code: 'pa', aliases: ['ਪੰਜਾਬੀ'] },
  { name: 'Gujarati', code: 'gu', aliases: ['ગુજરાતી'] },
  { name: 'Kannada', code: 'kn', aliases: ['ಕನ್ನಡ'] },
  { name: 'Malayalam', code: 'ml', aliases: ['മലയാളം'] },
  { name: 'Sinhala', code: 'si', aliases: ['සිංහල'] },
  { name: 'Urdu', code: 'ur', rtl: true, aliases: ['اردو'] },
  { name: 'Persian', code: 'fa', rtl: true, aliases: ['farsi', 'فارسی'] },
  { name: 'Turkish', code: 'tr', aliases: ['turkce', 'türkçe'] },
  { name: 'Vietnamese', code: 'vi', aliases: ['tieng viet', 'tiếng việt'] },
  { name: 'Thai', code: 'th', aliases: ['ไทย'] },
  { name: 'Indonesian', code: 'id', aliases: ['bahasa indonesia'] },
  { name: 'Malay', code: 'ms', aliases: ['bahasa melayu'] },
  { name: 'Tagalog', code: 'tl', aliases: ['filipino'] },
  { name: 'Dutch', code: 'nl', aliases: ['nederlands'] },
  { name: 'Polish', code: 'pl', aliases: ['polski'] },
  { name: 'Ukrainian', code: 'uk', aliases: ['українська'] },
  { name: 'Greek', code: 'el', aliases: ['ελληνικά'] },
  { name: 'Swedish', code: 'sv', aliases: ['svenska'] },
  { name: 'Norwegian', code: 'no', aliases: ['norsk'] },
  { name: 'Danish', code: 'da', aliases: ['dansk'] },
  { name: 'Finnish', code: 'fi', aliases: ['suomi'] },
  { name: 'Czech', code: 'cs', aliases: ['cestina', 'čeština'] },
  { name: 'Slovak', code: 'sk', aliases: ['slovenčina'] },
  { name: 'Hungarian', code: 'hu', aliases: ['magyar'] },
  { name: 'Romanian', code: 'ro', aliases: ['română'] },
  { name: 'Bulgarian', code: 'bg', aliases: ['български'] },
  { name: 'Croatian', code: 'hr', aliases: ['hrvatski'] },
  { name: 'Serbian', code: 'sr', aliases: ['српски'] },
  { name: 'Slovenian', code: 'sl', aliases: ['slovenščina'] },
  { name: 'Catalan', code: 'ca', aliases: ['català'] },
  { name: 'Basque', code: 'eu', aliases: ['euskara'] },
  { name: 'Galician', code: 'gl', aliases: ['galego'] },
  { name: 'Irish', code: 'ga', aliases: ['gaeilge'] },
  { name: 'Welsh', code: 'cy', aliases: ['cymraeg'] },
  { name: 'Icelandic', code: 'is', aliases: ['íslenska'] },
  { name: 'Estonian', code: 'et', aliases: ['eesti'] },
  { name: 'Latvian', code: 'lv', aliases: ['latviešu'] },
  { name: 'Lithuanian', code: 'lt', aliases: ['lietuvių'] },
  { name: 'Georgian', code: 'ka', aliases: ['ქართული'] },
  { name: 'Armenian', code: 'hy', aliases: ['հայերեն'] },
  { name: 'Amharic', code: 'am', aliases: ['አማርኛ'] },
  { name: 'Swahili', code: 'sw', aliases: ['kiswahili'] },
  { name: 'Yoruba', code: 'yo' },
  { name: 'Zulu', code: 'zu' },
  { name: 'Hausa', code: 'ha' },
  { name: 'Somali', code: 'so' },
  { name: 'Mongolian', code: 'mn', aliases: ['монгол'] },
  { name: 'Burmese', code: 'my', aliases: ['myanmar'] },
  { name: 'Khmer', code: 'km', aliases: ['cambodian'] },
  { name: 'Lao', code: 'lo' },
  { name: 'Kazakh', code: 'kk' },
  { name: 'Uzbek', code: 'uz' },
  { name: 'Azerbaijani', code: 'az', aliases: ['azeri'] },
  { name: 'Latin', code: 'la' },
  { name: 'Esperanto', code: 'eo' },
];

const LANG_ATTR_MAP: Record<string, string> = {
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  de: 'German',
  it: 'Italian',
  pt: 'Portuguese',
  ja: 'Japanese',
  zh: 'Chinese',
  'zh-hans': 'Chinese (Simplified)',
  'zh-cn': 'Chinese (Simplified)',
  'zh-hant': 'Chinese (Traditional)',
  'zh-tw': 'Chinese (Traditional)',
  ko: 'Korean',
  bo: 'Tibetan',
  ar: 'Arabic',
  he: 'Hebrew',
  iw: 'Hebrew',
  ru: 'Russian',
  hi: 'Hindi',
  sa: 'Sanskrit',
  ne: 'Nepali',
  bn: 'Bengali',
  ta: 'Tamil',
  te: 'Telugu',
  mr: 'Marathi',
  ur: 'Urdu',
  fa: 'Persian',
  tr: 'Turkish',
  vi: 'Vietnamese',
  th: 'Thai',
  id: 'Indonesian',
  ms: 'Malay',
  tl: 'Tagalog',
  nl: 'Dutch',
  pl: 'Polish',
  uk: 'Ukrainian',
  el: 'Greek',
  sv: 'Swedish',
  no: 'Norwegian',
  nb: 'Norwegian',
  da: 'Danish',
  fi: 'Finnish',
  cs: 'Czech',
  sk: 'Slovak',
  hu: 'Hungarian',
  ro: 'Romanian',
  bg: 'Bulgarian',
  hr: 'Croatian',
  sr: 'Serbian',
  sl: 'Slovenian',
  ca: 'Catalan',
  ga: 'Irish',
  cy: 'Welsh',
  is: 'Icelandic',
  et: 'Estonian',
  lv: 'Latvian',
  lt: 'Lithuanian',
  ka: 'Georgian',
  hy: 'Armenian',
  am: 'Amharic',
  sw: 'Swahili',
  mn: 'Mongolian',
  my: 'Burmese',
  km: 'Khmer',
  lo: 'Lao',
  la: 'Latin',
};

export function findLanguageOption(name: string): LanguageOption | undefined {
  const q = name.trim().toLowerCase();
  if (!q) return undefined;
  return AVAILABLE_LANGUAGES.find(
    (l) =>
      l.name.toLowerCase() === q ||
      l.code.toLowerCase() === q ||
      l.aliases?.some((a) => a.toLowerCase() === q)
  );
}

export function isAvailableLanguageName(name: string): boolean {
  const q = name.trim().toLowerCase();
  if (!q) return false;
  return AVAILABLE_LANGUAGES.some((l) => l.name.toLowerCase() === q);
}

const GOOGLE_CODE_OVERRIDES: Record<string, string> = {
  'zh-hans': 'zh-CN',
  'zh-hant': 'zh-TW',
  zh: 'zh-CN',
};

export function toGoogleTranslateCode(nameOrCode: string): string | null {
  const trimmed = nameOrCode.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  if (lower === 'auto' || lower === 'auto-detect' || lower === 'detect language') {
    return 'auto';
  }
  const opt = findLanguageOption(trimmed);
  if (opt) {
    return GOOGLE_CODE_OVERRIDES[opt.code.toLowerCase()] ?? opt.code;
  }
  if (/^[a-z]{2,3}(-[a-z0-9]{2,4})?$/i.test(trimmed)) {
    return GOOGLE_CODE_OVERRIDES[lower] ?? trimmed;
  }
  return null;
}

export function fromGoogleTranslateCode(code: string): string {
  const norm = code.trim().toLowerCase();
  if (!norm) return '';
  if (LANG_ATTR_MAP[norm]) return LANG_ATTR_MAP[norm];
  const base = norm.split('-')[0];
  if (LANG_ATTR_MAP[base]) return LANG_ATTR_MAP[base];
  const match = findLanguageOption(norm) ?? findLanguageOption(base);
  return match ? match.name : code.trim();
}

export function filterLanguages(query: string, limit = 8): LanguageOption[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return AVAILABLE_LANGUAGES.slice(0, limit);
  }
  const prefixMatches: LanguageOption[] = [];
  const substringMatches: LanguageOption[] = [];

  for (const lang of AVAILABLE_LANGUAGES) {
    const nameLower = lang.name.toLowerCase();
    const codeLower = lang.code.toLowerCase();
    const aliasMatch = lang.aliases?.some((a) => a.toLowerCase().includes(q));
    if (nameLower.startsWith(q) || codeLower === q) {
      prefixMatches.push(lang);
    } else if (nameLower.includes(q) || codeLower.includes(q) || aliasMatch) {
      substringMatches.push(lang);
    }
  }

  return [...prefixMatches, ...substringMatches].slice(0, limit);
}

export function detectLanguageLocally(
  text: string,
  langAttr?: string | null
): { language: string; needsRemoteRefinement: boolean } {
  if (langAttr) {
    const norm = langAttr.trim().toLowerCase();
    const base = norm.split('-')[0];
    const mapped = LANG_ATTR_MAP[norm] || LANG_ATTR_MAP[base];
    if (mapped) {
      return { language: mapped, needsRemoteRefinement: false };
    }
  }

  let hasTibetan = false;
  let hasKana = false;
  let hasHan = false;
  let hasHangul = false;
  let hasArabic = false;
  let hasPersianUrduChars = false;
  let hasHebrew = false;
  let hasCyrillic = false;
  let hasUkrainianChars = false;
  let hasGreek = false;
  let hasDevanagari = false;
  let hasThai = false;
  let hasBengali = false;
  let hasTamil = false;
  let hasGeorgian = false;
  let hasArmenian = false;
  let hasEthiopic = false;
  let hasVietnamese = false;
  let hasLatinExt = false;

  for (const ch of text) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp >= 0x0f00 && cp <= 0x0fff) hasTibetan = true;
    else if ((cp >= 0x3040 && cp <= 0x30ff) || (cp >= 0x31f0 && cp <= 0x31ff)) hasKana = true;
    else if ((cp >= 0x4e00 && cp <= 0x9fff) || (cp >= 0x3400 && cp <= 0x4dbf)) hasHan = true;
    else if ((cp >= 0xac00 && cp <= 0xd7af) || (cp >= 0x1100 && cp <= 0x11ff)) hasHangul = true;
    else if (cp >= 0x0600 && cp <= 0x06ff) {
      hasArabic = true;
      if (cp === 0x067e || cp === 0x0686 || cp === 0x0698 || cp === 0x06af || cp === 0x06cc) {
        hasPersianUrduChars = true;
      }
    } else if (cp >= 0x0590 && cp <= 0x05ff) hasHebrew = true;
    else if (cp >= 0x0400 && cp <= 0x052f) {
      hasCyrillic = true;
      if (cp === 0x0404 || cp === 0x0454 || cp === 0x0406 || cp === 0x0456 || cp === 0x0407 || cp === 0x0457 || cp === 0x0490 || cp === 0x0491) {
        hasUkrainianChars = true;
      }
    } else if ((cp >= 0x0370 && cp <= 0x03ff) || (cp >= 0x1f00 && cp <= 0x1fff)) hasGreek = true;
    else if (cp >= 0x0900 && cp <= 0x097f) hasDevanagari = true;
    else if (cp >= 0x0e00 && cp <= 0x0e7f) hasThai = true;
    else if (cp >= 0x0980 && cp <= 0x09ff) hasBengali = true;
    else if (cp >= 0x0b80 && cp <= 0x0bff) hasTamil = true;
    else if (cp >= 0x10a0 && cp <= 0x10ff) hasGeorgian = true;
    else if (cp >= 0x0530 && cp <= 0x058f) hasArmenian = true;
    else if (cp >= 0x1200 && cp <= 0x137f) hasEthiopic = true;
    else if (
      (cp >= 0x1ea0 && cp <= 0x1ef9) ||
      cp === 0x0102 || cp === 0x0103 ||
      cp === 0x0110 || cp === 0x0111 ||
      cp === 0x01a0 || cp === 0x01a1 ||
      cp === 0x01af || cp === 0x01b0
    ) {
      hasVietnamese = true;
    } else if (cp >= 0x00c0 && cp <= 0x024f && cp !== 0x00d7 && cp !== 0x00f7) {
      hasLatinExt = true;
    }
  }

  if (hasTibetan) return { language: 'Tibetan', needsRemoteRefinement: false };
  if (hasKana) return { language: 'Japanese', needsRemoteRefinement: false };
  if (hasHangul) return { language: 'Korean', needsRemoteRefinement: false };
  if (hasHan) return { language: 'Chinese', needsRemoteRefinement: false };
  if (hasArabic) {
    return {
      language: hasPersianUrduChars ? 'Persian' : 'Arabic',
      needsRemoteRefinement: hasPersianUrduChars,
    };
  }
  if (hasHebrew) return { language: 'Hebrew', needsRemoteRefinement: false };
  if (hasCyrillic) {
    return {
      language: hasUkrainianChars ? 'Ukrainian' : 'Russian',
      needsRemoteRefinement: !hasUkrainianChars,
    };
  }
  if (hasGreek) return { language: 'Greek', needsRemoteRefinement: false };
  if (hasDevanagari) return { language: 'Hindi', needsRemoteRefinement: true };
  if (hasThai) return { language: 'Thai', needsRemoteRefinement: false };
  if (hasBengali) return { language: 'Bengali', needsRemoteRefinement: false };
  if (hasTamil) return { language: 'Tamil', needsRemoteRefinement: false };
  if (hasGeorgian) return { language: 'Georgian', needsRemoteRefinement: false };
  if (hasArmenian) return { language: 'Armenian', needsRemoteRefinement: false };
  if (hasEthiopic) return { language: 'Amharic', needsRemoteRefinement: false };
  if (hasVietnamese) return { language: 'Vietnamese', needsRemoteRefinement: false };

  const lower = text.toLowerCase();
  if (/[ßäöü]/.test(lower)) return { language: 'German', needsRemoteRefinement: true };
  if (/[ñ¿¡]/.test(lower)) return { language: 'Spanish', needsRemoteRefinement: true };
  if (/[ãõ]/.test(lower)) return { language: 'Portuguese', needsRemoteRefinement: true };
  if (/[œçàâêîôûéèëïü]/.test(lower) || hasLatinExt) {
    return { language: 'French', needsRemoteRefinement: true };
  }

  return { language: 'English', needsRemoteRefinement: true };
}
