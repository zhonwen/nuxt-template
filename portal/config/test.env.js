// var merge = require('webpack-merge')
var devEnv = require('./dev.env')

// module.exports = merge(devEnv, {
//   NODE_ENV: '"testing"'
// })

module.exports = Object.assign({}, devEnv, {
  NODE_ENV: '"testing"'
})
