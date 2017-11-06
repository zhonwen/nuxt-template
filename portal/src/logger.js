const loglevel = require('loglevel')
// import moment from 'moment'
const { store } = require('./index')

var logFns = ['error', 'warn', 'info', 'debug', 'trace']

var LoggerWrapper = function(baseLogger, ...prefixes) {

  // this.fnProxies = {}

  var logger = {
    global: loglevel
  }

  for (var m of logFns) {
    if (typeof baseLogger[m] == 'function') {
      ((m) => {
        Object.defineProperty(logger, m, {
          get: () => {
            this.getPrefix = () => {
              // console.log(prefixes)
              var str = ''
              if (store && store.state.reqId) {
                // console.log(`getPrefix ${store.state.reqId}`)
                str += `[REQ_ID: ${store.state.reqId}]`
              }
              for (var prefix of prefixes) {
                // console.log('getPrefix no store or no reqId')
                str += `[${prefix}]`
              }
              return str
            }
            // return baseLogger[m].bind(baseLogger, `[${moment().format('YYYY-MM-DD h:mm:ss.SSS')}]${this.getPrefix()}`)
            return baseLogger[m].bind(baseLogger, `${this.getPrefix()}`)
          }
        })
      })(m)
      // this.fnProxies[m] = baseLogger[m].bind(baseLogger, `[${moment().format('YYYY-MM-DD h:mm:ss.SSS')}]${this.getPrefix()}`)
    }
  }

  return logger
}

module.exports = (...prefixes) => {
  // var logger = prefixes.length === 0 ? loglevel : loglevel.getLogger(prefixes[0])
  // loglevel.setLevel('trace')
  // if (store && store.state.reqId) {
  //   // console.log(store.state.reqId)
  //   return new LoggerWrapper(loglevel, `REQ_ID: ${store.state.reqId}`, ...prefixes)
  // } else {
  //   console.log('no store or no reqId')
  //   return new LoggerWrapper(loglevel, ...prefixes)
  // }
  return new LoggerWrapper(loglevel, ...prefixes)
}
