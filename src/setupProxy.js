const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'https://resback.sampaarsh.cloud',
      changeOrigin: true,
      pathRewrite: {
        '^/api': '',
      },
    })
  );
};
