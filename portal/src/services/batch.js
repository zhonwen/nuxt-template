import Fetch from './api'

export default {
    //批次货列表
    loadBatchs(query = {}) {
        return Fetch('POST', `/pub/view/activity/get`, query).then((response) => {
            return response
        })
    },
    //货源推荐
    loadShopRecommandedBatchs(activityId = '', size = 2) {
        return Fetch('POST', `/pub/view/recom/activity/get`, { activityId, size }).then((response) => {
            return response
        })
    },
    //感兴趣的货源
    loadRecommandedBatchs(activityId = '', recoSize = 5) {
        return Fetch('POST', `/pub/view/recom/activity/get`, { activityId, recoSize }).then((response) => {
            return response
        })
    },
    //货源详情
    loadBatchDetail(activityId = '') {
        return Fetch('POST', `/pub/view/activity/${activityId}/get`).then((response) => {
            return response
        })
    },
    //指定货源的商品列表
    loadBathGoods(activityId = '', page = 1, rows = 30) {
        return Fetch('POST', `/pub/view/activity/${activityId}/goods/get`, { page, rows }).then((response) => {
            return response
        })
    }
}