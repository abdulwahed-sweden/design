// Minimal types for the parts of opentype.js used by build-patterns.ts.
declare module "opentype.js" {
  type Path = { toPathData(decimalPlaces?: number): string }
  type Glyph = {
    advanceWidth: number
    getPath(x: number, y: number, fontSize: number): Path
  }
  type Font = { unitsPerEm: number; charToGlyph(char: string): Glyph }
  const opentype: { parse(buffer: ArrayBuffer): Font }
  export default opentype
}
