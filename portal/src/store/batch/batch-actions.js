export const actionTypes = {
    LOAD_BATCH: 'batch/LOAD_BATCH',
    LOAD_RECOMMAND: 'batch/LOAD_RECOMMAND',
    LOAD_GOODS: 'goods/LOAD_GOODS',
    INIT_MODULE: 'batch/INIT_MODULE'
}

import { mutationTypes } from './batch-mutations'
import models from '../../models'
import batchService from '../../services/batch'
import goodsService from '../../services/goods'

export const loadBatch = ({ state, dispatch, commit }, batchId) => {
    return batchService.loadBatchDetail(batchId).then(detail => {
        commit(mutationTypes.SET_DETAIL, detail)
    })
}

export const loadRecommand = ({ state, dispatch, commit }, batchId) => {
    return batchService.loadRecommandedBatchs(batchId).then(recommands => {
        commit(mutationTypes.SET_RECOMMAND, recommands.recomOne)
        commit(mutationTypes.SET_SHOPRECOMMAND, recommands.recomTwo)
    })
}

export const loadGoods = ({ state, dispatch, commit }, batchId) => {
    return goodsService.loadGoodsList(batchId).then(goods => {
        commit(mutationTypes.SET_GOODS, goods)
    })
}

export const initModule = ({ state, dispatch, commit, rootState }) => {
    let id = rootState.route.params.id
    return Promise.all([
        dispatch(actionTypes.LOAD_BATCH, id),
        dispatch(actionTypes.LOAD_RECOMMAND, id),
        dispatch(actionTypes.LOAD_GOODS, id)
    ]).then(() => {
        commit(mutationTypes.SET_MODULE)
    })
}

export default {
    [actionTypes.LOAD_BATCH]: loadBatch,
    [actionTypes.LOAD_RECOMMAND]: loadRecommand,
    [actionTypes.LOAD_GOODS]: loadGoods,
    [actionTypes.INIT_MODULE]: initModule
}