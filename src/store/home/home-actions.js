import commonService from '../../services/common'
import goodsService from '../../services/goods'
import { mutationTypes } from './home-mutations'

export const actionTypes = {
    INIT_MODULE: 'home/INIT_MODULE',
    LOAD_INVENTORY: 'home/LOAD_INVENTORY',
    LOAD_PURCHASE: 'home/LOAD_PURCHASE',
    LOAD_WOMENWEAR: 'home/LOAD_WOMENWEAR',
    LOAD_MENWEAR: 'home/LOAD_MENWEAR',
    LOAD_CHILDRENWEAR: 'home/LOAD_CHILDRENWEAR',
    LOAD_TOTALGOODS: 'home/LOAD_TOTALGOODS',
    LOAD_TODAYGOODS: 'home/LOAD_TODAYGOODS'
}

export const loadTodayGoods = ({ commit }) => {
    return commonService.loadTodayCounting().then(total => {
        commit(mutationTypes.SET_TODAY, total)
    })
}

export const loadTotoalGoods = ({ commit, state, dispatch }) => {
    return commonService.loadTotal().then(total => {
        commit(mutationTypes.SET_TOTAL, total)
    })
}

export const initModule = ({ dispatch }) => {
    return Promise.all([
        // dispatch(actionTypes.LOAD_TOTALGOODS),
        // dispatch(actionTypes.LOAD_TODAYGOODS),

        dispatch(actionTypes.LOAD_INVENTORY),
        dispatch(actionTypes.LOAD_PURCHASE),
        // dispatch(actionTypes.LOAD_WOMENWEAR),
        // dispatch(actionTypes.LOAD_MENWEAR),
        // dispatch(actionTypes.LOAD_CHILDRENWEAR),
    ]).then(() => {

    })
}

// 库存
export const loadInventory = ({ commit }) => {
    let query = {
        page:1,
        rows:6,
        theme:"我有好货"
    }
    return goodsService.loadGoodsList(query).then(batches => {
        commit(mutationTypes.SET_INVENTORY, batches);
    });
}
// 求购
export const loadPurchase  = ({ commit }) => {
    let query = {
        page:1,
        rows:6,
        theme:"我要求购"
    }
    return goodsService.loadGoodsList(query).then(batches => {
        commit(mutationTypes.SET_PURCHASE, batches);
    });
}
// 女装
export const loadWomenWear = ({ commit }) => {
    let query = {
        page:1,
        rows:3,
        types:"女装"
    }
    return goodsService.loadGoodsList(query).then(batches => {
        commit(mutationTypes.SET_WOMENWEAR, batches);
    });
}
// 男装
export const loadMenWear = ({ commit }) => {
    let query = {
        page:1,
        rows:3,
        types:"男装"
    }
    return goodsService.loadGoodsList(query).then(batches => {
        commit(mutationTypes.SET_MENWEAR, batches);
    });
}
// 童装
export const loadChildrenWear = ({ commit }) => {
    let query = {
        page:1,
        rows:3,
        types:"童装"
    }
    return goodsService.loadGoodsList(query).then(batches => {
        commit(mutationTypes.SET_CHILDRENWEAR, batches);
    });
}

export default {
    [actionTypes.INIT_MODULE]: initModule,
    [actionTypes.LOAD_INVENTORY]: loadInventory,
    [actionTypes.LOAD_PURCHASE]: loadPurchase,
    [actionTypes.LOAD_WOMENWEAR]: loadWomenWear,
    [actionTypes.LOAD_MENWEAR]: loadMenWear,
    [actionTypes.LOAD_CHILDRENWEAR]: loadChildrenWear,
    [actionTypes.LOAD_TOTALGOODS]: loadTotoalGoods,
    [actionTypes.LOAD_TODAYGOODS]: loadTodayGoods,
}