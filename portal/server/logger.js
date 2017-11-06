// import loglevel from 'loglevel'
// import moment from 'moment'

// var logFns = ['error', 'warn', 'info', 'debug', 'trace']

// module.exports = (prefix) => {
//   var logger = loglevel.getLogger(prefix)
//   var fnProxies = {}
//   var fnProxyGenerator = (fnName) => {
//     return (...entries) => {
//       var newEntries = []
//       for (var entry of entries) {
//         if (typeof entry === 'object') {
//           entry = JSON.stringify(entry)
//         }
//         newEntries.push(entry)
//       }
//       logger[fnName](`[${moment().format('YYYY-MM-DD h:mm:ss.SSS')}]`, prefix, ...newEntries)
//     }
//   }
//   for (var key of logFns) {
//     fnProxies[key] = fnProxyGenerator(key)
//   }
//   logger.setLevel('trace')
//   return Object.assign({}, logger, fnProxies, {global: loglevel})
// }

var loglevel = require('loglevel')
var moment = require('moment')

var logFns = ['error', 'warn', 'info', 'debug', 'trace']

var LoggerWrapper = function(baseLogger, prefixes) {

  var logger = {
    global: loglevel
  }

  for (var m of logFns) {
    if (typeof baseLogger[m] == 'function') {
      ((m) => {
        Object.defineProperty(logger, m, {
          get: () => {
            this.getPrefix = () => {
              var str = ''
              for (var prefix of prefixes) {
                str += `[${prefix}]`
              }
              return str
            }
            return baseLogger[m].bind(baseLogger, `[${moment().format('YYYY-MM-DD h:mm:ss.SSS')}]${this.getPrefix()}`)
          }
        })
      })(m)
    }
  }

  return logger
}

module.exports = function () {
  // var logger = prefixes.length === 0 ? loglevel : loglevel.getLogger(prefixes[0])
  loglevel.setLevel('trace')
  return new LoggerWrapper(loglevel, arguments)
}
