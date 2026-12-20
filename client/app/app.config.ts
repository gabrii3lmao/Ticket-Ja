export default defineAppConfig({
  ui: {
    colors: {
      primary: 'accent',
      neutral: 'ink',
      success: 'ink',
      info: 'ink',
      warning: 'accent',
      error: 'accent',
    },
    formField: {
      slots: {
        label: 'block font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-500',
      },
    },
  },
})
