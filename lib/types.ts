export interface ExtractedDesign {
  url: string
  colors: Array<{
    name: string
    hex: string
    usage: string
  }>
  typography: Array<{
    name: string
    family: string
    sizes: Record<string, string>
    weights: string[]
  }>
  spacing: {
    borderRadius: string[]
    padding: string[]
    maxWidth: string[]
  }
  components: {
    buttons: Array<{ label: string; style: string }>
    inputs: Array<{ label: string; style: string }>
    cards: Array<{ label: string; style: string }>
  }
}
