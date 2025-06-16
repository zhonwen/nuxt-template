import Fetch from './api'

export default {


    loadTypetag() {
        return Fetch('POST', `/pub/common/goodsTypetag/get`).then((response) => {
            return response
        })
    },

    loadTypes() {
        return Fetch('POST', `/pub/common/goodsNewtag/get`).then((response) => {
            return response
        })
    },

    loadZone() {
        return Fetch('POST', `/pub/common/zone/province`).then((response) => {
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
    //获取当日发布统计数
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
    },
    //填写联系人
    applyPublisher(postData) {
        return Fetch('POST', `/pub/huoqq/submit/add`, postData).then((response) => {
            return response
        })
    },
    //获取全部省市
    loadZone() {
        return Fetch('POST', `/pub/common/zone/get`).then((response) => {
            return response
        })
    },


}