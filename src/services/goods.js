import Fetch from './api'

export default {
    loadGoodsList(query = {}) {
        return Fetch('POST', `/pub/huoqq/viewdata/get`, query).then((response) => {
            return response
        })
    },
    loadGood(goodId = {}) {
        return Fetch('POST', `/pub/view/goods/${goodId}/get`).then((response) => {
            return response
        })
    }
}