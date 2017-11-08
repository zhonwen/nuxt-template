export const actionTypes = {
    LOAD_TYPES: 'batch-list/LOAD_TYPES',
    LOAD_PROVINCES: 'batch-list/LOAD_PROVINCES',
    LOAD_BATCHS: 'batch-list/LOAD_BATCHS',
    INIT_MODULE: 'batch-list/INIT_MODULE'
}

import { mutationTypes } from './batch-list-mutations'
import models from '../../models'
import goodsService from '../../services/goods'
import commonService from '../../services/common'

export const loadTypes = ({ commit }) => {
    return commonService.loadTypes().then(types => {
        commit(mutationTypes.SET_TYPES, types);
    });
}

export const loadProvinces = ({ commit }) => {
    return commonService.loadProvince().then(provinces => {
        commit(mutationTypes.SET_PROVINCES, provinces);
    });
}

export const loadBatchs = ({ commit }, query) => {
    return goodsService.loadGoodsList(query).then(batches => {
        commit(mutationTypes.SET_BATCHS, batches);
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

    if (rootState.route.query.page) {
        query.page = rootState.route.query.page
    } else {
        query.page = 1;
    }

    if (rootState.route.query.type) {
        query.type = rootState.route.query.type
    } else {
        query.type = "";
    }

    if (rootState.route.query.provinceCode) {
        query.provinceCode = rootState.route.query.provinceCode

    } else {
        query.provinceCode = "";
    }



    return Promise.all([
        dispatch(actionTypes.LOAD_TYPES),
        dispatch(actionTypes.LOAD_PROVINCES),
        dispatch(actionTypes.LOAD_BATCHS, query)
    ]).then(() => {
        commit(mutationTypes.SET_MODULE)
    })
}

export default {
    [actionTypes.LOAD_BATCHS]: loadBatchs,
    [actionTypes.LOAD_TYPES]: loadTypes,
    [actionTypes.LOAD_PROVINCES]: loadProvinces,
    [actionTypes.INIT_MODULE]: initModule
}