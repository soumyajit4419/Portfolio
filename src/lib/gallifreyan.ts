// The Linear Gallifreyan font (public/assets/gallifreyan/Linear_Gallifreyan_V3.ttf) maps
// standard ASCII letters/digits/punctuation directly to Gallifreyan glyph shapes, so
// "translating" text is really just validating it against the font's supported charset
// before it's rendered with that font.
const SUPPORTED_CHARS = new Set(
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 ()*+-/=@[]\\{}".split("")
);

export interface GallifreyanTranslation {
  text: string;
  unsupportedChars: string[];
}

export function isGallifreyanSupported(char: string): boolean {
  return SUPPORTED_CHARS.has(char);
}

export function toGallifreyanText(input: string): GallifreyanTranslation {
  const unsupportedChars = new Set<string>();
  const text = Array.from(input)
    .filter((char) => {
      if (isGallifreyanSupported(char)) return true;
      unsupportedChars.add(char);
      return false;
    })
    .join("");

  return { text, unsupportedChars: Array.from(unsupportedChars) };
}
