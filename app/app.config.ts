export default defineAppConfig({
  ui: {
    colors: {
      primary: 'ocean',
      secondary: 'navy',
      success: 'whatsapp',
      info: 'sky',
      warning: 'amber',
      error: 'rose',
      neutral: 'slate'
    },
    header: {
      slots: {
        center: 'hidden xl:flex',
        toggle: 'xl:hidden',
        content: 'xl:hidden',
        overlay: 'xl:hidden'
      }
    }
  }
})
