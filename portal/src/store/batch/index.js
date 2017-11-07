import getters from './batch-getters'
import actions from './batch-actions'
import mutations from './batch-mutations'

const state = {
    detail: {},
    shopRecommands: [],
    recommands: [],
    goods: {}
}

export default {
    state,
    getters,
    actions,
    mutations
}