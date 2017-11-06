export const actionTypes = {
    LOAD_MERCHANT: 'merchant/LOAD_MERCHANT',
    LOAD_MERCHANT_BATCHS: 'merchant/LOAD_MERCHANT_BATCHS',
    INIT_MODULE: 'merchant/INIT_MODULE'
}


import { mutationTypes } from './merchant-mutations'
import models from '../../models'
import merchantService from '../../services/merchant'

export const loadMerchant = ({ commit, rootState }, MerchantId) => {
    return merchantService.loadMerchant(MerchantId).then(merchant => {
        commit(mutationTypes.SET_MERCHANT, merchant);
    });
}

export const loadMerchantBatchs = ({ commit, rootState }, query) => {
    return merchantService.loadMerchantBatchs(rootState.route.params.id, query).then(merchantBatchs => {
        commit(mutationTypes.SET_MERCHANT_BATHCS, merchantBatchs);
    });
}

export const initModule = ({ state, dispatch, commit, rootState }) => {
    var query = {
        page: 1,
        rows: 48,
        provinceCode: '',
        cityCode: '',
        type: ''
    }
    query.page = rootState.route.query.page ? rootState.route.query.page : 1
    let id = rootState.route.params.id;
    return Promise.all([
        dispatch(actionTypes.LOAD_MERCHANT_BATCHS, query),
        dispatch(actionTypes.LOAD_MERCHANT, id)
    ]).then(() => {
        commit(mutationTypes.SET_MODULE)
    })
}

export default {
    [actionTypes.LOAD_MERCHANT_BATCHS]: loadMerchantBatchs,
    [actionTypes.LOAD_MERCHANT]: loadMerchant,
    [actionTypes.INIT_MODULE]: initModule
}