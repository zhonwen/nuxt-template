import getters from './batch-list-getters'
import actions from './batch-list-actions'
import mutations from './batch-list-mutations'

import models from '../../models'

const state = {
    types: [],
    provinces: [],
    batchs: {},
    batchPage: models.page,
    searchType: '',
    searchProvince: ''
}

export default {
    state,
    getters,
    actions,
    mutations
}