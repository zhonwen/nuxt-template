import Fetch from './api'

export default {
    //好货详情
    loadGoods(goodsId) {
        return Fetch('POST', `/pub/view/goods/${goodsId}/get`).then((response) => {
            return response
        })
    },
    loadGoodsList(activityId, page = 1, rows = 9999) {
        return Fetch('POST', `/pub/view/activity/${activityId}/goods/get`, { page, rows }).then((response) => {
            return response
        })
    }

}