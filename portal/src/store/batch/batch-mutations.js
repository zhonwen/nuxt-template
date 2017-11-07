export const mutationTypes = {
    SET_SHOPRECOMMAND: 'batch/SET_SHOPRECOMMAND',
    SET_RECOMMAND: 'batch/SET_RECOMMAND',
    SET_DETAIL: 'batch/SET_DETAIL',
    SET_GOODS: 'batch/SET_GOODS',
    SET_MODULE: 'batch/SET_MODULE'
}

export default {
    [mutationTypes.SET_MODULE]() {

    },
    [mutationTypes.SET_SHOPRECOMMAND](state, recommands) {
        state.shopRecommands = recommands
    },
    [mutationTypes.SET_RECOMMAND](state, recommands) {
        state.recommands = recommands
    },
    [mutationTypes.SET_GOODS](state, goods) {
        state.goods = goods
    },
    [mutationTypes.SET_DETAIL](state, batch) {
        state.detail = batch
    }

}