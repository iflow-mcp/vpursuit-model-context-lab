import typescript from '/tmp/build-test/node_modules/@rollup/plugin-typescript/dist/es/index.js';
import resolve from '/tmp/build-test/node_modules/@rollup/plugin-node-resolve/dist/es/index.js';
import commonjs from '/tmp/build-test/node_modules/@rollup/plugin-commonjs/dist/es/index.js';
import json from '/tmp/build-test/node_modules/@rollup/plugin-json/dist/es/index.js';

export default {
  input: 'src/index.ts',
  output: {
    file: 'dist/index.js',
    format: 'esm',
    sourcemap: true,
    banner: '#!/usr/bin/env node',
  },
  plugins: [
    typescript({
      tsconfig: './tsconfig.rollup.json',
      typescript: (await import('/tmp/build-test/node_modules/typescript/lib/typescript.js')).default,
      noEmitOnError: false,
      include: ['src/**/*.ts'],
      exclude: ['node_modules', '**/*.test.ts'],
    }),
    resolve({
      preferBuiltins: true,
      extensions: ['.ts', '.js', '.json'],
    }),
    commonjs(),
    json(),
  ],
  external: [
    '@modelcontextprotocol/sdk',
    /^@modelcontextprotocol\/sdk\//,
    'fs',
    'path',
    'child_process',
    'stream',
    'util',
    'events',
    'crypto',
  ],
  onwarn(warning, warn) {
    if (warning.code === 'CIRCULAR_DEPENDENCY') return;
    warn(warning);
  },
};