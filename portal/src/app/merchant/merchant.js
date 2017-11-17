require('./merchant.less')

import { mapState } from 'vuex'
import store from '../../store'
import { actionTypes } from '../../store/merchant/merchant-actions'
import Pager from '../../components/pager/pager'
import GoodsList from '../../components/goods-list/goods-list'

export default {
    template: require('./merchant.html'),
    data() {
        return {
            query: {
                page: 1,
                rows: 48
            }
        }
    },
    components: {
        GoodsList,
        Pager
    },
    computed: {
        ...mapState({
            merchant: state => {
                return state.merchant.detail
            },
            merchantBatchs: state => state.merchant.batchs
        })
    },
    // watch: {
    //     $route() {
    //         this.query.page = this.$route.query.page ? this.$route.query.page : 1,
    //         store.dispatch(actionTypes.INIT_MODULE)
    //     }

    // },
    methods: {
        handleCurrentChange(val) {
            this.query.page = val
            store.dispatch(actionTypes.LOAD_MERCHANT_BATCHS, this.query);
        }
    },
    created() {
        this.query.page = this.$route.query.page ? this.$route.query.page : 1;
    },
    beforeRouteEnter(to, from, next) {
        next(vm => {
            // 如果页面为 Server-Side-Render 请求的结果
            // from.name 为 null
            // 该页面的 beforeRouteEnter 不重新加载数据
            if (from.name) {
                store.dispatch(actionTypes.INIT_MODULE)
            }
        })
    },
    preFetch(store) {
        return store.dispatch(actionTypes.INIT_MODULE)
    }
}