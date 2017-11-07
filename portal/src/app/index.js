import App from './app'

import BatchList from './batch-list'
import Batch from './batch'
import Merchant from './merchant'

export default {
    component: App,
    routes: [
         { path: '/',  alias: '/batchList',module: BatchList },
        {
            path: '/merchant/:id',
            name: 'merchant',
            module: Merchant
        },
        {
            path: '/batch/:id',
            name: 'batch',
            module: Batch
        },
        {
            path: '/batchList',
            name: 'batchList',
            module: BatchList
        }


    ]
}