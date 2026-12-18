const path = require('path');

// Configuration commune aux deux modes : un seul point d'entrée JavaScript, publié dans dist/js.
module.exports = {
  entry: {
    app: './js/app.js',
  },
  output: {
    path: path.resolve(__dirname, 'dist'),
    clean: true,
    filename: './js/app.js',
  },
};
