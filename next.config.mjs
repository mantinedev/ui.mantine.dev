import path from 'node:path';

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: false,
  trailingSlash: true,
  output: 'export',
  bundlePagesRouterDependencies: true,
  turbopack: {
    root: path.resolve(import.meta.dirname, '..'),
    resolveAlias: {
      react: './node_modules/react',
      'react-dom': './node_modules/react-dom',
    },
  },
};

export default config;
