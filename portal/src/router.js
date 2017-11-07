import VueRouter from 'vue-router'
import Vuex from 'vuex'
import eventBus from './event-bus'
import state from './store'

function ResolveRoutes(routes) {
    if (routes) {
        for (let route of routes) {
            if (route.module && !route.component) {
                route.component = route.module.component
            }
            if (route.module && !route.children) {
                route.children = route.module.routes
            }
            if (route.module && route.name) {
                route.module.name = route.name
            }
            ResolveRoutes(route.children)
        }
    }
}

var router

export function initRouter(routes) {
    ResolveRoutes(routes)
    router = new VueRouter({
        mode: 'history',
        scrollBehavior: () => ({ y: 0 }),
        routes: routes
    })
    router.beforeEach((to, from, next) => {
        eventBus.$emit('$scroll:app:to', { scrollTop: 0 })
        eventBus.$emit('$click:app')
        next()
    })
    return router
}

export default router