export const mutationTypes = {
    SET_MODULE: 'home/SET_MODULE',
    SET_TOTAL: 'home/SET_TOTAL',
    SET_TODAY: 'home/SET_TODAY'
}

export default {
    [mutationTypes.SET_MODULE](state) {

    },
    [mutationTypes.SET_TOTAL](state, total) {
        state.totalCounting = total
    },
    [mutationTypes.SET_TODAY](state, total) {
        state.todayCounting = total
    }
}