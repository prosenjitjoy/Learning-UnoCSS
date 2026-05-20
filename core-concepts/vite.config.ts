import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import UnoCss from 'unocss/vite'
import { presetWind4, presetIcons, transformerDirectives, transformerCompileClass } from 'unocss'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    UnoCss({
      presets: [
        presetWind4(),
        presetIcons(),
      ],
      transformers: [
        transformerDirectives(),
        transformerCompileClass(),
      ]
    })
  ],
})
