export const actionTypes = {
    LOAD_TYPES: 'batch-list/LOAD_TYPES',
    LOAD_PROVINCES: 'batch-list/LOAD_PROVINCES',
    LOAD_GOODS_TAGS: 'batch-list/LOAD_GOODS_TAGS',
    LOAD_BATCHS: 'batch-list/LOAD_BATCHS',
    INIT_MODULE: 'batch-list/INIT_MODULE'
}

import { mutationTypes } from './batch-list-mutations'
import goodsService from '../../services/goods'
import commonService from '../../services/common'

export const loadTypes = ({ commit }) => {
    return commonService.loadTypetag().then(types => {
        commit(mutationTypes.SET_TYPES, types);
    });
}

export const loadtags = ({ commit }) => {
    return commonService.loadTypes().then(tags => {
        commit(mutationTypes.SET_GOODS_TAGS, tags);
    });
}

export const loadProvinces = ({ commit }) => {
    return commonService.loadZone().then(provinces => {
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
        type: '',
        tags: '',
        searchStr: '',

        types:'',
        newTags:'',
        theme:''
    }

    if (rootState.route.query.page) {
        query.page = rootState.route.query.page
    } else {
        query.page = 1;
    }

    if (rootState.route.query.types) {
        query.types = rootState.route.query.types
    } else {
        query.types = "";
    }

    if (rootState.route.query.provinceCode) {
        query.provinceCode = rootState.route.query.provinceCode

    } else {
        query.provinceCode = "";
    }

    if (rootState.route.query.newTags) {
        query.newTags = rootState.route.query.newTags
    } else {
        query.newTags = "";
    }

    if (rootState.route.query.theme) {
        query.theme = rootState.route.query.theme
    } else {
        query.theme = "";
    }

    if (rootState.route.query.q) {
        query.searchStr = rootState.route.query.q
    } else {
        query.searchStr = "";
    }

    return Promise.all([
        dispatch(actionTypes.LOAD_TYPES),
        dispatch(actionTypes.LOAD_PROVINCES),
        dispatch(actionTypes.LOAD_GOODS_TAGS),
        dispatch(actionTypes.LOAD_BATCHS, query)
    ]).then(() => {
        commit(mutationTypes.SET_MODULE)
    })
}

export default {
    [actionTypes.LOAD_BATCHS]: loadBatchs,
    [actionTypes.LOAD_TYPES]: loadTypes,
    [actionTypes.LOAD_GOODS_TAGS]: loadtags,
    [actionTypes.LOAD_PROVINCES]: loadProvinces,
    [actionTypes.INIT_MODULE]: initModule
}
