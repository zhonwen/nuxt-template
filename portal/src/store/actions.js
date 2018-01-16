import commonService from '../services/common'

export const actionTypes = {
    INIT_MODULE: 'INIT_MODULE',
    LOAD_TOTALGOODS: 'LOAD_TOTALGOODS',
}

import { mutationTypes } from './mutations'

export const initModule = ({ commit, state, dispatch }) => {
    return Promise.all([
        // dispatch(actionTypes.LOAD_TOTALGOODS)
    ])
}

export const loadTotoalGoods = ({ commit, state, dispatch }) => {
    return commonService.loadTotal().then(total => {
        commit(mutationTypes.SET_TOTAL, total)
    })
}

export default {
    [actionTypes.INIT_MODULE]: initModule,
    [actionTypes.LOAD_TOTALGOODS]: loadTotoalGoods
}