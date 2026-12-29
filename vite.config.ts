import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
    plugins: [react()],
    base: '/portfolio-ed/',
    server: {
        host: true,
    },
    resolve: {
        alias: {
            '@': path.resolve(import.meta.dirname, './src'),
        },
    },
    build: {
        rolldownOptions: {
            output: {
                codeSplitting: {
                    groups: [
                        {
                            name: 'react',
                            test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
                        },
                        {
                            name: 'motion',
                            test: /node_modules[\\/](framer-motion|motion-dom|motion-utils)[\\/]/,
                        },
                        {
                            name: 'fontawesome',
                            test: /node_modules[\\/]@fortawesome[\\/]/,
                        },
                        {
                            name: 'vendor',
                            test: /node_modules[\\/]/,
                        },
                    ],
                },
            },
        },
    },
});
