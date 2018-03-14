export const mutationTypes = {
    SET_MODULE: 'home/SET_MODULE',
    SET_TOTAL: 'home/SET_TOTAL',
    SET_TODAY: 'home/SET_TODAY',
    SET_INVENTORY: 'home/SET_INVENTORY',
    SET_PURCHASE: 'home/SET_PURCHASE',
    SET_WOMENWEAR: 'home/SET_WOMENWEAR',
    SET_MENWEAR: 'home/SET_MENWEAR',
    SET_CHILDRENWEAR: 'home/SET_CHILDRENWEAR',
}

export default {
    [mutationTypes.SET_MODULE](state) {

    },
    [mutationTypes.SET_INVENTORY](state, batchs) {
        state.inventory = batchs
    },
    [mutationTypes.SET_PURCHASE](state, batchs) {
        state.purchase = batchs
    },
    [mutationTypes.SET_WOMENWEAR](state, batchs) {
        state.womenWear = batchs
    },
    [mutationTypes.SET_MENWEAR](state, batchs) {
        state.menWear = batchs
    },
    [mutationTypes.SET_CHILDRENWEAR](state, batchs) {
        state.childrenWear = batchs
    },
    [mutationTypes.SET_TOTAL](state, total) {
        state.totalCounting = total
    },
    [mutationTypes.SET_TODAY](state, total) {
        state.todayCounting = total
    }
}