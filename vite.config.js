import react from '@vitejs/plugin-react';
import vue from '@vitejs/plugin-vue';

// Builds the previews of the React and Vue pages. Hugo copies them from static/.
export default {
  plugins: [react(), vue()],
  publicDir: false,
  build: {
    outDir: 'static/previews',
    license: { fileName: 'licenses.md' },
    cssCodeSplit: false,
    rolldownOptions: {
      input: { react: 'previews/react.jsx', vue: 'previews/vue.js' },
      output: { entryFileNames: '[name].js', assetFileNames: 'previews[extname]' },
    },
  },
};
