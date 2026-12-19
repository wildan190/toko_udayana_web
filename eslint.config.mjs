// @ts-check
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt({
  rules: {
    // Nama properti seperti "@type" pada schema JSON-LD cukup dikutip seperlunya.
    '@stylistic/quote-props': ['error', 'as-needed'],
    'vue/quote-props': ['error', 'as-needed'],
    // Template Nuxt UI tetap ringkas: atribut pendek boleh berada dalam satu baris.
    'vue/max-attributes-per-line': 'off'
  }
})
