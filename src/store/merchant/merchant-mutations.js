export const mutationTypes = {
    SET_MERCHANT: 'merchant/SET_MERCHANT',
    SET_MERCHANT_BATHCS: 'merchant/SET_MERCHANT_BATCHS',
    SET_MODULE: 'merchant/SET_MODULE'
}

export default {
    [mutationTypes.SET_MODULE](state) {

    },
    [mutationTypes.SET_MERCHANT](state, merchant) {
        state.detail = merchant
    },
    [mutationTypes.SET_MERCHANT_BATHCS](state, merchantBatchs) {
        state.batchs = merchantBatchs
    }
}