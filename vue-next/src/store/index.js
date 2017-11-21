import Vue from 'vue'
import Vuex from 'vuex'
import actions from './actions'
import mutations from './mutations'
import getters from './getters'

import batchList from './batch-list'

Vue.use(Vuex)

export function createStore () {
  return new Vuex.Store({
    modules: {
        batchList
    },
    state: {
      totalGoods: 0
    },
    actions,
    mutations,
    getters
  })
}
