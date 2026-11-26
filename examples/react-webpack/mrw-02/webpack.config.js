'use strict'

const path = require('path')

module.exports = {
  mode: 'development',
  entry: path.join(__dirname, 'src', 'index'),
  output: {
    path: path.join(__dirname, 'dist'),
    filename: 'bundle.js',
    publicPath: '/dist/'
  },
  devServer: {
    // O HTML fica na raiz do exercício; o bundle continua sendo servido em /static/.
    static: {
      directory: __dirname
    }
  }
}
