import { defineConfig } from 'vitest/config';

import react from '@vitejs/plugin-react';



export default defineConfig({

 plugins: [react()],

 test: {

  globals: true,

  environment: 'jsdom',

  setupFiles: './setupTests.jsx',

  include: ['**/*.test.{js,jsx}'], // Detecta cualquier archivo con .test.jsx en el proyecto

 },

});