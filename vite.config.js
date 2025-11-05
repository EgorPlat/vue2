const { createVuePlugin } = require('vite-plugin-vue2');

module.exports = {
    plugins: [createVuePlugin()],
    server: {
        port: 3000,
        open: true
    },
    resolve: {
        alias: {
            '@': '/src',
        }
    }
}