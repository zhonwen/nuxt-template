import Fetch from './api'

export default {
    //批次货列表
    loadBatchs(query = {}) {
        return Fetch('POST', `/pub/huoqq/viewdata/get`, query).then((response) => {
            return response
        })
    }
}