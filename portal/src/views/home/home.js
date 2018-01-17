import { actionTypes } from '../../store/home/home-actions'
import { PageHeader } from '../../components'
import commomService from '../../services/common'
export default {
    name: 'Home',
    data() {
        return {
            form: {
                name: '',
                mobile: '',
                address: '',
                message: ''
            }
        }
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
        publish() {
            if (!this.form.name) {
                this.form.message = "请输入您的称呼"
                return
            }
            // if (!this.form.address) {
            //     this.form.message = "请选择所在省市"
            // }
            if (!this.form.mobile) {
                this.form.message = "请输入手机号码"
                return
            } else {
                if (!/^[0-9]{11}$/.test(this.form.mobile)) {
                    this.form.message = "手机号码格式错误"
                    return
                }
            }
            this.form.message = ''

            commomService.applyPublisher({
                name: this.name,
                phone: this.mobile,
                provinceCode: '',
                provinceName: '',
                cityCode: '',
                cityName: ''
            }).then(data => {
                this.form.message = "感谢您的信任</br>我们的库存专家会尽快与您取得联系！"
            })
        }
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