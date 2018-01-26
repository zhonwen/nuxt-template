import Vue from 'vue'
import Router from 'vue-router'

import { BatchList, Merchant, Home, About, Detail } from '../views'

Vue.use(Router)

export function createRouter() {
    return new Router({
        mode: 'history',
        fallback: false,
        scrollBehavior: () => ({ y: 0 }),
        routes: [
            { path: '/batchList', component: BatchList, name: 'batchList' },
            { path: '/', component: Home, name: 'home' },
            { path: '/merchant/:id', component: Merchant, name: 'merchant' },
            { path: '/about', component: About, name: 'about' },
            { path: '/detail/:id', component: Detail, name: 'detail' }
        ]
    })
}