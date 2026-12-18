import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react({
      include: /\.[jt]sx?$/,
      jsxRuntime: 'automatic',
      babel: {
        plugins: [['babel-plugin-styled-components', {fileName: false}]],
      },
    }),
  ],
})
