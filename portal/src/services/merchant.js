import Fetch from './api'

export default {
    //
    loadMerchantBatchs(shopId, query) {
        return Fetch('POST', `/pub/view/shop/${shopId}/activity/get`, query).then((response) => {
            return response
        })
    },
    loadMerchant(shopId = '') {
        return Fetch('POST', `/pub/view/shop/${shopId}/get`).then((response) => {
            return response
        })
    }
}