import Fetch from './api'

export default {
    //获取商品类型
    loadTypes() {
        return Fetch('POST', `/pub/common/type/goods/2`).then((response) => {
            return response
        })
    },
    //获取省类型
    loadProvince() {
        return Fetch('POST', `/pub/common/zone/province`).then((response) => {
            return response
        })
    },
    //获取货源信息的统计数据
    loadTotal() {
        return Fetch('POST', `/pub/huoqq/goods/total/get`).then((response) => {
            return response
        })
    },
    loadTodayCounting() {
        return Fetch('POST', `/pub/huoqq/goods/todayinsert/get`).then((response) => {
            return response
        })
    },
    //获取标签列表
    loadTags(code) {
        return Fetch('POST', `/pub/common/${code}/get`).then((response) => {
            return response
        })
    }

}