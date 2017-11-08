import App from './app'

import BatchList from './batch-list'
import Merchant from './merchant'

export default {
    component: App,
    routes: [
        { path: '/', alias: '/batchList', module: BatchList },
        {
            path: '/batchList',
            name: 'batchList',
            module: BatchList
        },
        {
            path: '/merchant/:id',
            name: 'merchant',
            module: Merchant
        }



    ]
}