export const mutationTypes = {
    SET_GOODS: 'goods/SET_GOODS',
    SET_RECOMMAND: 'goods/SET_RECOMMAND',
    SET_MODULE: 'goods/SET_MODULE'
}

export default {
    [mutationTypes.SET_GOODS](state, goods) {
        state.goods = goods
    },
    [mutationTypes.SET_RECOMMAND](state, recommands) {
        state.recommands = recommands
    },
    [mutationTypes.SET_MODULE](state) {}
}