import getters from './home-getters'
import actions from './home-actions'
import mutations from './home-mutations'


const state = {
    totalCounting: 1250,
    todayCounting: 99978,
    inventory: {},
    purchase : {},
    womenWear: {},
    menWear: {},
    childrenWear: {},
}

export default {
    state,
    getters,
    actions,
    mutations
}