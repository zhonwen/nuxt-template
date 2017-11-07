import getters from './merchant-getters'
import actions from './merchant-actions'
import mutations from './merchant-mutations'

import models from '../../models'

const state = {
    detail: {},
    batchs: {}
}

export default {
    state,
    getters,
    actions,
    mutations
}