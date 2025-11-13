// Color utilities for design extraction
export function rgbToHex(rgb: string): string {
  const result = rgb.match(/\d+/g)
  if (!result || result.length < 3) return '#000000'
  
  const r = parseInt(result[0])
  const g = parseInt(result[1])
  const b = parseInt(result[2])
  
  return '#' + [r, g, b].map(x => {
    const hex = x.toString(16)
    return hex.length === 1 ? '0' + hex : hex
  }).join('')
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null
}

export function getColorLuminance(hex: string): number {
  const rgb = hexToRgb(hex)
  if (!rgb) return 0
  
  // Calculate relative luminance
  const { r, g, b } = rgb
  const [rs, gs, bs] = [r, g, b].map(c => {
    c = c / 255
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  })
  
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const lum1 = getColorLuminance(hex1)
  const lum2 = getColorLuminance(hex2)
  const lighter = Math.max(lum1, lum2)
  const darker = Math.min(lum1, lum2)
  return (lighter + 0.05) / (darker + 0.05)
}

export function isValidColor(color: string): boolean {
  return /^#[0-9A-F]{6}$/i.test(color)
}

export function categorizeColor(hex: string): string {
  const rgb = hexToRgb(hex)
  if (!rgb) return 'Unknown'
  
  const { r, g, b } = rgb
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const diff = max - min
  
  // Check for grayscale
  if (diff < 15) {
    if (max < 50) return 'Dark Gray'
    if (max > 200) return 'Light Gray'
    return 'Gray'
  }
  
  // Check for primary colors
  if (r > g && r > b) {
    if (r > 180 && g < 100 && b < 100) return 'Red'
    if (r > 150 && g > 100 && b < 100) return 'Orange'
  }
  
  if (g > r && g > b) {
    if (g > 180 && r < 100 && b < 100) return 'Green'
    if (g > 150 && r > 100 && b < 150) return 'Yellow'
  }
  
  if (b > r && b > g) {
    if (b > 180 && r < 100 && g < 100) return 'Blue'
    if (b > 150 && r > 100 && g < 150) return 'Purple'
  }
  
  return 'Mixed'
}
