import Vue from 'vue'
import Router from 'vue-router'

import { BatchList, Merchant } from '../views'

Vue.use(Router)

export function createRouter() {
    return new Router({
        mode: 'history',
        fallback: false,
        scrollBehavior: () => ({ y: 0 }),
        routes: [
            { path: '/', component: BatchList, name: 'batchList' },
            {
                path: '/batchList',
                redirect: {
                    name: 'batchList'
                }
            },
            { path: '/merchant/:id', component: Merchant, name: 'merchant' },
        ]
    })
}