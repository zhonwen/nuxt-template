import Fetch from './api'

export default {
    //获取商品类型
    loadTypes() {
        return Fetch('POST', `/pub/common/type/goods`).then((response) => {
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
        return Fetch('POST', `/pub/view/activity/total/get`).then((response) => {
            return response
        })
    }

}