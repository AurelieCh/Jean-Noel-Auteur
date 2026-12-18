const path = require('path');
const { merge } = require('webpack-merge');
const common = require('./webpack.common.js');

module.exports = merge(common, {
  mode: 'development',
  devtool: 'inline-source-map',
  devServer: {
    liveReload: true,
    hot: true,
    open: true,
    static: ['./'],
    setupMiddlewares: (middlewares) => {
      // Tout en dernier : si aucun fichier ne correspond, on sert la page 404
      middlewares.push({
        name: 'page-404',
        middleware: (req, res, next) => {
          const ext = path.extname(req.path);
          if (req.method !== 'GET' || (ext && ext !== '.html')) return next();
          res.status(404).sendFile(path.resolve(__dirname, '404.html'));
        },
      });
      return middlewares;
    },
  },
});
