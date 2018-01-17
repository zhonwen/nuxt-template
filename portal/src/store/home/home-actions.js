import commonService from '../../services/common'
import { mutationTypes } from './home-mutations'

export const actionTypes = {
    INIT_MODULE: 'home/INIT_MODULE',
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
        dispatch(actionTypes.LOAD_TOTALGOODS),
        dispatch(actionTypes.LOAD_TODAYGOODS)
    ]).then(() => {

    })
}

export default {
    [actionTypes.INIT_MODULE]: initModule,
    [actionTypes.LOAD_TOTALGOODS]: loadTotoalGoods,
    [actionTypes.LOAD_TODAYGOODS]: loadTodayGoods,
}