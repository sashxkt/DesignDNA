# Design DNA Extractor

<div align="center">

**Extract complete design systems from any website instantly**

[![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=flat&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Puppeteer](https://img.shields.io/badge/Puppeteer-24.30-green?style=flat&logo=puppeteer)](https://pptr.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38bdf8?style=flat&logo=tailwind-css)](https://tailwindcss.com/)

[Live Demo](http://localhost:3000) • [Features](#features) • [Installation](#installation) • [API Documentation](#api-documentation)

</div>

---

## Overview

Design DNA Extractor is a powerful web application that reverse-engineers design systems from any website. Using advanced web scraping and CSS analysis, it automatically extracts colors, typography, spacing, and UI components, providing designers and developers with actionable design tokens and code.

**Perfect for:**
- Designers seeking color palette inspiration
- Developers analyzing competitor designs
- Teams conducting design audits
- Students learning design systems
- Accessibility professionals checking color contrast

## Features

### **Smart Color Extraction**
- Automatically identifies dominant colors from any website
- Categorizes colors by usage (backgrounds, text, borders, buttons)
- Ranks colors by frequency and visual importance
- Intelligent color naming and grouping
- Click-to-copy hex values with visual feedback

### **Typography Analysis**
- Detects all font families used across the site
- Captures font weights, sizes, and line heights
- Identifies heading and body text patterns
- Extracts font stack fallbacks

### **Spacing & Layout Detection**
- Analyzes border radius patterns
- Extracts padding and margin values
- Identifies container max-widths
- Discovers layout grid systems

### **Component Recognition**
- Identifies button styles and variants
- Analyzes input field designs
- Detects card and panel components
- Captures hover and focus states

### **Export Capabilities**
- **CSS Custom Properties**: Copy as CSS variables
- **Tailwind Config**: Generate Tailwind configuration
- **JSON Export**: Download complete design system
- **Component Code**: Get styled component snippets

### **Performance Features**
- Real-time processing with loading states
- Intelligent caching for faster re-analysis
- Responsive design for all devices
- Beautiful glassmorphism UI

## Tech Stack

- **Framework**: Next.js 16.0 with App Router
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React icons
- **Web Scraping**: Puppeteer with Chrome browser
- **State Management**: React hooks
- **Animation**: CSS transitions and transforms

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm
- Chrome browser (for Puppeteer)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/design-dna-extractor.git
cd design-dna-extractor
```

2. **Install dependencies**
```bash
pnpm install
```

3. **Install Puppeteer Chrome browser**
```bash
pnpm exec puppeteer browsers install chrome
```

4. **Start the development server**
```bash
pnpm dev
```

5. **Open your browser**
Navigate to `http://localhost:3000`

### Quick Usage

1. Enter any website URL (e.g., `https://stripe.com`, `https://github.com`)
2. Click "Extract Design DNA"
3. Wait 10-30 seconds for analysis
4. Explore the extracted design system
5. Copy colors, CSS, or Tailwind config as needed

## API Documentation

### Extract Design Endpoint

**POST** `/api/extract-design`

Extract design elements from a website URL.

#### Request Body
```typescript
{
  url: string // The website URL to analyze
}
```

#### Response
```typescript
{
  url: string
  colors: Array<{
    name: string    // Generated color name
    hex: string     // Hex color value
    usage: string   // Usage context (Background, Button, etc.)
  }>
  typography: Array<{
    name: string                    // Font category
    family: string                  // Font family name
    sizes: Record<string, string>   // Font sizes used
    weights: string[]               // Font weights available
  }>
  spacing: {
    borderRadius: string[]  // Border radius values found
    padding: string[]       // Padding values used
    maxWidth: string[]      // Container max-widths
  }
  components: {
    buttons: Array<{ label: string; style: string }>
    inputs: Array<{ label: string; style: string }>
    cards: Array<{ label: string; style: string }>
  }
}
```

#### Example Usage

```javascript
const response = await fetch('/api/extract-design', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ url: 'https://stripe.com' })
})

const designData = await response.json()
```

## Project Structure

```
design-dna-extractor/
├── app/                      # Next.js App Router
│   ├── api/extract-design/   # API route for design extraction
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/              # React components
│   ├── ui/                  # Reusable UI components
│   ├── color-palette.tsx    # Color display component
│   ├── design-extractor.tsx # Main extraction interface
│   ├── design-results.tsx   # Results display
│   └── ...                  # Other components
├── lib/                     # Utility libraries
│   ├── color-utils.ts       # Color manipulation utilities
│   ├── types.ts            # TypeScript type definitions
│   └── utils.ts            # General utilities
└── styles/                  # Additional styles
```

## Color Extraction Algorithm

Our intelligent color extraction process:

1. **DOM Traversal**: Visits every element on the page
2. **Style Computation**: Extracts computed CSS styles
3. **Color Identification**: Finds background, text, and border colors
4. **RGB to Hex Conversion**: Normalizes color formats
5. **Usage Categorization**: Classifies colors by context
6. **Frequency Analysis**: Ranks colors by usage frequency
7. **Intelligent Naming**: Generates meaningful color names

## Configuration

### Environment Variables

Create a `.env.local` file:

```env
# Puppeteer Configuration
PUPPETEER_EXECUTABLE_PATH=/path/to/chrome
PUPPETEER_CACHE_DIR=/path/to/cache

# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000
RATE_LIMIT_RPM=60

# Development
NODE_ENV=development
```

### Puppeteer Options

The browser is configured with:
- Headless mode for server environments
- 1920x1080 viewport for consistent rendering
- 30-second timeout for page loads
- Network idle detection for SPA compatibility
- Disabled sandbox for Docker deployments

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect to Vercel
3. Deploy with these settings:

```bash
# Build Command
npm run build

# Install Command
npm install && npx puppeteer browsers install chrome
```

### Docker

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install

# Install Puppeteer Chrome
RUN npx puppeteer browsers install chrome

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Environment Considerations

- **Memory**: Puppeteer requires 1GB+ RAM
- **Browser**: Chrome must be installed
- **Network**: Outbound HTTPS access required
- **Security**: Consider rate limiting and input validation

## Testing

### Manual Testing

Test with these popular websites:
- `https://stripe.com` - Clean, modern design
- `https://github.com` - Dark mode support
- `https://airbnb.com` - Rich color palette
- `https://linear.app` - Minimal, precise design
- `https://vercel.com` - Gradient-heavy design

### Example Outputs

**Stripe.com Colors:**
```css
:root {
  --primary-blue: #635bff;
  --background-white: #ffffff;
  --text-dark: #1a1f36;
  --accent-green: #00d924;
}
```

**GitHub.com Tailwind Config:**
```json
{
  "theme": {
    "extend": {
      "colors": {
        "background": "#0d1117",
        "surface": "#161b22",
        "primary": "#238636",
        "text": "#e6edf3"
      }
    }
  }
}
```

## Limitations & Considerations

### Technical Limitations
- **Rendering**: JavaScript-heavy SPAs may not fully load
- **Authentication**: Cannot access login-protected content
- **Dynamic Content**: May miss dynamically generated styles
- **Performance**: Large websites take longer to analyze

### Ethical Considerations
- **Robots.txt**: Respects website scraping policies
- **Rate Limiting**: Prevents server overload
- **Fair Use**: For educational and research purposes
- **Attribution**: Credit original designs when using extracted elements

### Legal Notes
- Design analysis is generally permitted for competitive research
- Respect copyright and trademark laws
- Don't directly copy proprietary design systems
- Use extracted insights responsibly

## Contributing

We welcome contributions! Please see our contributing guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Setup

```bash
# Install dependencies
pnpm install

# Install Puppeteer Chrome
pnpm exec puppeteer browsers install chrome

# Start development server
pnpm dev

# Run linting
pnpm lint

# Build for production
pnpm build
```

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- **Puppeteer** for robust web scraping capabilities
- **Next.js** for the excellent development experience
- **Tailwind CSS** for utility-first styling
- **Radix UI** for accessible component primitives
- **Lucide** for beautiful icons

## Support

- Email: your-email@example.com
- Issues: [GitHub Issues](https://github.com/yourusername/design-dna-extractor/issues)
- Discussions: [GitHub Discussions](https://github.com/yourusername/design-dna-extractor/discussions)

---

<div align="center">

**Made with love for designers and developers**

[Star this repo](https://github.com/yourusername/design-dna-extractor) if you find it helpful!

</div>
# DesignDNA
