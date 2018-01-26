import { actionTypes } from '../../store/detail/detail-actions'
import { PageHeader } from '../../components'

export default {
    name: 'detail',
    components: {
        PageHeader
    },
    data() {
        return {
            error: false,
            bigImg: {}
        }
    },
    computed: {
        goods() {
            let goodsData = this.$store.state.detail.goods

            return goodsData
        }
    },
    methods: {
        imgEvent(index) {
            this.bigImg = this.goods.imgs[index]
        },
        getActiveData(index) {

        }
    },
    mounted() {

    },
    created() {
        this.$store.dispatch(actionTypes.INIT_MODULE).catch(() => {
            this.error = true
        })
    }
}