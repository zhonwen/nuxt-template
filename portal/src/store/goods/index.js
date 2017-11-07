import getters from './goods-getters'
import actions from './goods-actions'
import mutations from './goods-muatitions'

const state = {
    shop: {},
    shopOhter: [],
    gooods: {},
    recommands: []
}

export default {
    state,
    getters,
    actions,
    mutations
}