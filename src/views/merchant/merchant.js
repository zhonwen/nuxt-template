import { actionTypes } from '../../store/merchant/merchant-actions'
import { GoodsList, Pager, PageHeader } from '../../components'
import QRCode from 'qrcode'
import {url} from "../../assets/config";

export default {
    name: 'Merchant',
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
        Pager,
        PageHeader
    },
    computed: {
        merchant() {
            return this.$store.state.merchant.detail
        },
        merchantBatchs() {
            return this.$store.state.merchant.batchs;
        }
    },
    watch: {
        $route() {
            this.query.page = this.$route.query.page ? this.$route.query.page : 1;

            this.$store.dispatch(actionTypes.INIT_MODULE)
        }

    },
    methods: {
        handleCurrentChange(val) {
            this.query.page = val
            this.$store.dispatch(actionTypes.LOAD_MERCHANT_BATCHS, this.query);
        },
        qrCode(){
            var canvas = this.$refs.canvas
            QRCode.toCanvas(canvas, `${url().shareUrl}?wechatShare=/shop?shopId=${this.$route.params.id}&t=p2w`, function (error) {
                if (error){
                    
                }
            })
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
                vm.$store.dispatch(actionTypes.INIT_MODULE)
            }
        })
    },
    preFetch({ store, route }) {
        return store.dispatch(actionTypes.INIT_MODULE)
    }
}