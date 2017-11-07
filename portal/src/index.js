require('file-loader?name=[name].[ext]!./assets/favicon.ico')
import 'element-ui/lib/theme-default/index.css'

import Vue from 'vue'
import VueRouter from 'vue-router'
import { sync } from 'vuex-router-sync'

import { initRouter } from './router'

// App Components
import App from './app'

// Common Components
import Utils from './components/utils'
// Vuex Store
import store from './store'

Vue.config.errorHandler = function(err, vm) {
    console.log(err.stack)
}

// Plug in ElementUI
import ElementUI from 'element-ui'

// 调用 `MyPlugin.install(Vue)`
Vue.use(Utils)
Vue.use(ElementUI)
Vue.use(VueRouter)

var router = initRouter(App.routes)
sync(store, router)

App.component.router = router
App.component.store = store

router.goto = (routeOption) => {
    if (typeof routeOption === 'string') {
        routeOption = { name: routeOption }
    }
    var route = router.match(routeOption)
    var path = route.fullPath
    if (typeof routeOption === 'string') {
        router.push({ path })
    } else {
        router.push({
            path,
            params: routeOption.params,
            query: routeOption.query
        })
    }
}

const app = new Vue(App.component)

export { app, router, store }