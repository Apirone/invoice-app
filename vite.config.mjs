import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';
import fs from 'fs';
import * as process from 'process';

const packageJson = JSON.parse(
    fs.readFileSync(path.resolve(import.meta.dirname, 'package.json'), 'utf-8')
);
const appVersion = packageJson.version || '0.0.1';

function appendVersionQueryPlugin(version) {
    return {
        name: 'append-version-query',
        apply: 'build',
        transformIndexHtml: {
            order: 'post',
            handler(html) {
                return html.replace(
                    /(src|href)="([^"]+\.(js|mjs|css))"/g,
                    `$1="$2?v=${version}"`
                );
            },
        },
    };
}

export default ({ mode, command }) => {
    const env = loadEnv(mode, process.cwd());
    console.log(command);

    return defineConfig({
        base: env.VITE_PUBLIC_PATH,
        plugins: [
            vue(),
            appendVersionQueryPlugin(appVersion),
        ],
        resolve: {
            alias: {
                '@': path.resolve(import.meta.dirname, 'src'),
            },
        },
        build: {
            cssCodeSplit: false,
            rollupOptions: {
                output: {
                    inlineDynamicImports: true,
                    entryFileNames: 'script.min.js',
                    assetFileNames: (assetInfo) => {
                        const isCss = assetInfo.names
                            ? assetInfo.names.some((name) => name.endsWith('.css'))
                            : assetInfo.name?.endsWith('.css');

                        return isCss ? 'style.min.css' : '[name].[ext]';
                    },
                },
            },
        },
        css: {
            preprocessorOptions: {
                scss: {
                    api: 'modern',
                },
            },
        },
    });
};
