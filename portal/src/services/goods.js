import Fetch from './api'

export default {
    loadGoodsList(query = {}) {
        return Fetch('POST', `/pub/huoqq/viewdata/get`, query).then((response) => {
            return response
        })
    }
}