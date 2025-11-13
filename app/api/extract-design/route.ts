import { NextRequest, NextResponse } from 'next/server'
import puppeteer from 'puppeteer'

export async function POST(request: NextRequest) {
  try {
    const { url } = await request.json()
    
    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 })
    }

    // Validate URL
    try {
      new URL(url)
    } catch {
      return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 })
    }

    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    })
    
    const page = await browser.newPage()
    
    // Set viewport and user agent
    await page.setViewport({ width: 1920, height: 1080 })
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36')
    
    try {
      await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 })
    } catch (error) {
      await browser.close()
      return NextResponse.json({ error: 'Failed to load the website' }, { status: 400 })
    }

    // Extract design elements
    const extractedData = await page.evaluate(() => {
      // Helper function to convert RGB to HEX
      function rgbToHex(rgb: string): string {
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

      // Helper function to get color usage context
      function getColorUsage(element: Element, color: string): string {
        const tagName = element.tagName.toLowerCase()
        const classList = Array.from(element.classList).join(' ')
        
        if (tagName === 'button' || classList.includes('btn')) return 'Button'
        if (tagName === 'a' || classList.includes('link')) return 'Link'
        if (tagName === 'h1' || tagName === 'h2' || tagName === 'h3' || tagName === 'h4' || tagName === 'h5' || tagName === 'h6') return 'Heading'
        if (classList.includes('nav') || tagName === 'nav') return 'Navigation'
        if (classList.includes('header') || tagName === 'header') return 'Header'
        if (classList.includes('footer') || tagName === 'footer') return 'Footer'
        if (classList.includes('card') || classList.includes('panel')) return 'Card/Panel'
        if (element === document.body) return 'Background'
        return 'Text/Content'
      }

      // Extract colors
      const colors = new Map<string, { hex: string; usage: string; count: number }>()
      
      const allElements = document.querySelectorAll('*')
      allElements.forEach(element => {
        const computedStyle = window.getComputedStyle(element)
        
        // Background colors
        const bgColor = computedStyle.backgroundColor
        if (bgColor && bgColor !== 'rgba(0, 0, 0, 0)' && bgColor !== 'transparent') {
          const hex = rgbToHex(bgColor)
          if (hex !== '#000000' || bgColor.includes('0, 0, 0')) {
            const usage = getColorUsage(element, hex)
            const existing = colors.get(hex)
            if (existing) {
              existing.count++
            } else {
              colors.set(hex, { hex, usage, count: 1 })
            }
          }
        }

        // Text colors
        const textColor = computedStyle.color
        if (textColor) {
          const hex = rgbToHex(textColor)
          const usage = getColorUsage(element, hex)
          const existing = colors.get(hex)
          if (existing) {
            existing.count++
          } else {
            colors.set(hex, { hex, usage, count: 1 })
          }
        }

        // Border colors
        const borderColor = computedStyle.borderColor
        if (borderColor && borderColor !== 'rgba(0, 0, 0, 0)' && borderColor !== 'transparent') {
          const hex = rgbToHex(borderColor)
          const usage = 'Border'
          const existing = colors.get(hex)
          if (existing) {
            existing.count++
          } else {
            colors.set(hex, { hex, usage, count: 1 })
          }
        }
      })

      // Sort colors by frequency and get top colors
      const sortedColors = Array.from(colors.values())
        .sort((a, b) => b.count - a.count)
        .slice(0, 12)
        .map((color, index) => ({
          name: `Color ${index + 1}`,
          hex: color.hex,
          usage: color.usage
        }))

      // Extract typography
      const fontFamilies = new Map<string, { family: string; weights: Set<string>; sizes: Set<string> }>()
      
      allElements.forEach(element => {
        const computedStyle = window.getComputedStyle(element)
        const fontFamily = computedStyle.fontFamily.replace(/['"]/g, '').split(',')[0].trim()
        const fontWeight = computedStyle.fontWeight
        const fontSize = computedStyle.fontSize
        
        if (fontFamily && fontFamily !== 'inherit') {
          const existing = fontFamilies.get(fontFamily)
          if (existing) {
            existing.weights.add(fontWeight)
            existing.sizes.add(fontSize)
          } else {
            fontFamilies.set(fontFamily, {
              family: fontFamily,
              weights: new Set([fontWeight]),
              sizes: new Set([fontSize])
            })
          }
        }
      })

      const typography = Array.from(fontFamilies.entries())
        .slice(0, 4)
        .map(([family, data], index) => ({
          name: index === 0 ? 'Primary' : `Font ${index + 1}`,
          family: data.family,
          sizes: { default: Array.from(data.sizes)[0] || '16px' },
          weights: Array.from(data.weights)
        }))

      // Extract spacing values
      const borderRadiuses = new Set<string>()
      const paddings = new Set<string>()
      const maxWidths = new Set<string>()

      allElements.forEach(element => {
        const computedStyle = window.getComputedStyle(element)
        
        const borderRadius = computedStyle.borderRadius
        if (borderRadius && borderRadius !== '0px') {
          borderRadiuses.add(borderRadius)
        }

        const padding = computedStyle.padding
        if (padding && padding !== '0px') {
          paddings.add(padding.split(' ')[0]) // Get first value
        }

        const maxWidth = computedStyle.maxWidth
        if (maxWidth && maxWidth !== 'none') {
          maxWidths.add(maxWidth)
        }
      })

      const spacing = {
        borderRadius: Array.from(borderRadiuses).slice(0, 6),
        padding: Array.from(paddings).slice(0, 6),
        maxWidth: Array.from(maxWidths).slice(0, 4)
      }

      // Extract component patterns
      const buttons = Array.from(document.querySelectorAll('button, .btn, [role="button"]'))
        .slice(0, 3)
        .map((btn, index) => {
          const computedStyle = window.getComputedStyle(btn as Element)
          return {
            label: `Button ${index + 1}`,
            style: `bg-color: ${computedStyle.backgroundColor}; color: ${computedStyle.color}; border-radius: ${computedStyle.borderRadius}`
          }
        })

      const inputs = Array.from(document.querySelectorAll('input[type="text"], input[type="email"], textarea'))
        .slice(0, 2)
        .map((input, index) => {
          const computedStyle = window.getComputedStyle(input as Element)
          return {
            label: `Input ${index + 1}`,
            style: `border: ${computedStyle.border}; border-radius: ${computedStyle.borderRadius}`
          }
        })

      const cards = Array.from(document.querySelectorAll('.card, .panel, [class*="card"], [class*="panel"]'))
        .slice(0, 2)
        .map((card, index) => {
          const computedStyle = window.getComputedStyle(card as Element)
          return {
            label: `Card ${index + 1}`,
            style: `background: ${computedStyle.backgroundColor}; box-shadow: ${computedStyle.boxShadow}; border-radius: ${computedStyle.borderRadius}`
          }
        })

      return {
        colors: sortedColors,
        typography,
        spacing,
        components: {
          buttons: buttons.length > 0 ? buttons : [{ label: "No buttons found", style: "" }],
          inputs: inputs.length > 0 ? inputs : [{ label: "No inputs found", style: "" }],
          cards: cards.length > 0 ? cards : [{ label: "No cards found", style: "" }]
        }
      }
    })

    await browser.close()

    return NextResponse.json({
      url,
      ...extractedData
    })

  } catch (error) {
    console.error('Error extracting design:', error)
    return NextResponse.json(
      { error: 'Failed to extract design elements from the website' },
      { status: 500 }
    )
  }
}
