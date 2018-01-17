import getters from './batch-list-getters'
import actions from './batch-list-actions'
import mutations from './batch-list-mutations'


const state = {
    types: [],
    provinces: [],
    tags: [],
    batchs: {},
    searchType: '',
    searchProvince: ''
}

export default {
    state,
    getters,
    actions,
    mutations
}
