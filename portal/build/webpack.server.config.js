const webpack = require('webpack')
const base = require('./webpack.base.config')

var StatsPlugin = require('stats-webpack-plugin')

var config = require('../config')
var merge = require('webpack-merge')
var utils = require('./utils')

const serverWebpackConfig = Object.assign({}, base, {
  target: 'node',
  devtool: false,
  entry: './src/server-entry.js',
  output: Object.assign({}, base.output, {
    filename: 'server-bundle.js',
    libraryTarget: 'commonjs2'
  }),
  externals: Object.keys(require('../package.json').dependencies),
  plugins: [
    new webpack.DefinePlugin({
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'development'),
      'process.env.VUE_ENV': '"server"'
    }),
    new StatsPlugin('server.stats.json', {
      chunkModules: true,
    })
  ]
})

module.exports = merge(serverWebpackConfig, {
  module: {
    loaders: utils.styleLoaders({ sourceMap: config.dev.cssSourceMap, baseStyleLoader: 'fake-style-loader' })
  }
})
