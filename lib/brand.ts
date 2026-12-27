export const LUMONEXA_BRAND = {
  name: 'Lumonexa',
  parentBrand: 'Lumonexa',
  requiredSignature: 'Powered by Lumonexa',
  productNaming: '[Product Name] by Lumonexa',
  domain: 'https://lumonexa.vercel.app',
  colors: {
    midnight: '#050811',
    cyan: '#00F0FF',
    violet: '#8B5CF6',
    gold: '#F59E0B',
    light: '#F8FAFC',
  },
  typography: {
    sans: 'Geist',
    mono: 'Geist Mono',
  },
} as const

export type LumonexaBrand = typeof LUMONEXA_BRAND
