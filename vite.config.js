import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig(({ command, mode }) => {
    const isProd = mode === 'production';

    return {
        base: './',

        css: {
            preprocessorOptions: {
                scss: {
                    quietDeps: true,
                },
            }
        },

        build: {
            outDir: 'resources',
            emptyOutDir: false,
            sourcemap: 'inline',
            minify: isProd,
            esbuild: {
                legalComments: 'inline',
            },
            rollupOptions: {
                input: {
                    'theme': path.resolve(import.meta.dirname, 'src/scss/main.scss'),
                    'fonts': path.resolve(import.meta.dirname, 'src/scss/fonts.scss'),
                    'imports': path.resolve(import.meta.dirname, 'src/css/imports.css'),
                },
                output: {
                    entryFileNames: `js/[name].js`,
                    chunkFileNames: `js/[name].js`,
                    assetFileNames: '[ext]/[name].[ext]'
                }
            }
        }
    };
});
