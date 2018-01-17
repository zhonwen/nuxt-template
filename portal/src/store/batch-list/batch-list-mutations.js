export const mutationTypes = {
    SET_TYPES: 'batch-list/SET_TYPES',
    SET_PROVINCES: 'batch-list/SET_PROVINCES',
    SET_BATCHS: 'batch-list/SET_BATCHS',
    SET_MODULE: 'batch-list/SET_MODULE',
    SET_GOODS_TAGS: 'batch-list/SET_GOODS_TAGS'
}

export default {
    [mutationTypes.SET_MODULE](state) {

    },
    [mutationTypes.SET_TYPES](state, types) {
        state.types = types
    },
    [mutationTypes.SET_GOODS_TAGS](state, tags) {
        state.tags = tags
    },
    [mutationTypes.SET_PROVINCES](state, provinces) {
        state.provinces = provinces
    },
    [mutationTypes.SET_BATCHS](state, batchs) {
        state.batchs = batchs
    }
}