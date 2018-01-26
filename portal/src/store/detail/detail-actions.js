export const actionTypes = {
    LOAD_GOOD: 'detail/LOAD_GOOD',
    INIT_MODULE: 'detail/INIT_MODULE'
}

import { mutationTypes } from './detail-mutations'
import goodsService from '../../services/goods'

export const loadGood = ({ commit }, goodId) => {
    return goodsService.loadGood(goodId).then(goods => {
        commit(mutationTypes.SET_GOOD, goods);
    });
}

export const initModule = ({ state, dispatch, commit, rootState }) => {
    let goodId = rootState.route.params.id;

    return Promise.all([
        dispatch(actionTypes.LOAD_GOOD, goodId)
    ]).then(() => {
        commit(mutationTypes.SET_MODULE)
    })
}

export default {
    [actionTypes.LOAD_GOOD]: loadGood,
    [actionTypes.INIT_MODULE]: initModule
}