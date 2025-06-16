export const mutationTypes = {
    SET_GOOD: 'detail/SET_GOOD',
    SET_MODULE: 'detail/SET_MODULE'
}

export default {
    [mutationTypes.SET_MODULE](state) {

    },
    [mutationTypes.SET_GOOD](state, goods) {
        state.goods = goods
    }
}