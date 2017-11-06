var jsonServer = require('json-server')

// fake libs
var faker = require('faker')
var chance = require('chance').Chance()

var users = require('./data/users')

module.exports = function (server) {
  server.use(jsonServer.rewriter({
    '/api/': '/'
  }))

  var router = jsonServer.router({
    "users": users
  })

  server.use(function (req, res, next) {
    if (req.path === '/db') {
      next()
    } else {
      next()
    }
  })

  server.use(router)
}
