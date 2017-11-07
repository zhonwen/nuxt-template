import Vue from 'vue'
import Vuex from 'vuex'

import batchList from './batch-list'
import batch from './batch'
import merchant from './merchant'

import getters from './getters'
import actions from './actions'
import mutations from './mutations'

import models from '../models'

const state = {
    totalGoods: 0
}

Vue.use(Vuex)

export default new Vuex.Store({
    modules: {
        batchList,
        batch,
        merchant
    },
    state,
    actions,
    getters,
    mutations
})