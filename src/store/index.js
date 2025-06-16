import Vue from 'vue'
import Vuex from 'vuex'
import actions from './actions'
import mutations from './mutations'
import getters from './getters'

import batchList from './batch-list'
import merchant from './merchant'
import home from './home'
import detail from './detail'

Vue.use(Vuex)

export function createStore() {
    return new Vuex.Store({
        modules: {
            batchList,
            merchant,
            home,
            detail
        },
        state: {

        },
        actions,
        mutations,
        getters
    })
}