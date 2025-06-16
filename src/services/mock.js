import Fetch from './api'

export default function MockFetch(method, api, params) {
    if (params instanceof Array) {
        params = {
            items: params
        }
    }
    return Fetch(method, api, params).then((response) => {
        if (response.headers.get('x-total-count')) {
            response.data = {
                total: response.headers.get('x-total-count'),
                items: response.data
            }
        }
        return response
    })
}