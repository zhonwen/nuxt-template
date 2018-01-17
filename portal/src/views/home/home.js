import { actionTypes } from '../../store/home/home-actions'
import { PageHeader } from '../../components'
export default {
    name: 'Home',
    data() {
        return {}
    },
    components: {
        PageHeader
    },
    computed: {
        totalCounting() {
            return this.$store.state.home.totalCounting
        },
        todayCounting() {
            return this.$store.state.home.todayCounting
        }
    },
    watch: {

    },
    methods: {

    },
    beforeRouteEnter(to, from, next) {
        next(vm => {
            // 如果页面为 Server-Side-Render 请求的结果
            // from.name 为 null
            // 该页面的 beforeRouteEnter 不重新加载数据
            if (from.name) {
                this.$store.dispatch(actionTypes.INIT_MODULE)
            }
        })
    },
    preFetch({ store, route }) {
        return store.dispatch(actionTypes.INIT_MODULE)
    }
}