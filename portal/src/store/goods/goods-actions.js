export const actionTypes = {
    LOAD_GOODS: 'goods/LOAD_GOODS',
    LOAD_RECOMMAND: 'goods/LOAD_RECOMMAND',
    INIT_MODULE: 'goods/INIT_MODULE'
}

import { mutationTypes } from './goods-mutations'
import batchService from '../../services/batch'
import goodsService from '../../services/goods'

export const loadGoods = ({ state, dispatch, commit }, goodsId) => {
    return goodsService.loadGoods(goodsId).then(goods => {
        commit(mutationTypes.SET_GOODS, goods)
    })
}

export const loadRecommand = ({ state, dispatch, commit }, goodsId) => {
    return batchService.loadRecommandedBatchs(goodsId).then(recommands => {
        commit(mutationTypes.SET_RECOMMAND, recommands)
    })
}

export const initModule = ({ state, dispatch, commit }) => {
    return Promise.all([
        dispatch(actionTypes.LOAD_GOODS),
        dispatch(actionTypes.LOAD_RECOMMAND)
    ]).then(() => {
        commit(mutationTypes.SET_MODULE)
    })
}

export default {
    [actionTypes.LOAD_GOODS]: loadGoods,
    [actionTypes.LOAD_RECOMMAND]: loadRecommand,
    [actionTypes.INIT_MODULE]: initModule
}