import loglevel from 'loglevel'

import Vue from 'vue'
import Raven from 'raven-js'
import RavenVue from 'raven-js/plugins/vue'
if (process.env.NODE_ENV === 'production') {
    loglevel.setLevel('warn')
    const dsn = 'https://3887c2b75d7744a5b20ce7d8b01c584d@sentry.io/107622'
    Raven.config(dsn)
        .addPlugin(RavenVue, Vue)
        .install()
} else {
    loglevel.setLevel('trace')
}

require('es6-promise').polyfill()
import { app, store } from './index'
import { Headers } from './services/api'

store.replaceState(window.__INITIAL_STATE__)
app.$mount('#app')
Headers['X-Page-Id'] = window.__INITIAL_STATE__.reqId