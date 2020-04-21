import { actionTypes } from '../../store/home/home-actions'
import { PageHeader } from '../../components'
import commomService from '../../services/common'
import TypeIntro from './typeIntro/index.vue'
export default {
    name: 'Home',
    data() {
        return {
            form: {
                name: '',
                mobile: '',
                address: ['', ''],
                message: '',
                showButton: true
            },
            options: [],
            query: {
                page: 1,
                rows: 48,
                provinceCode: '',
                cityCode: '',
                type: '',
                tags: '',
                searchStr: '',
            }
        }
    },
    components: {
        PageHeader,
        TypeIntro
    },
    computed: {
        totalCounting() {
            return this.$store.state.home.totalCounting
        },
        todayCounting() {
            return this.$store.state.home.todayCounting
        },
        // 库存
        inventory(){
            return this.$store.state.home.inventory;
        },
        // 求购
        purchase (){
            return this.$store.state.home.purchase;
        },
        // 女装
        womenWear(){
            return this.$store.state.home.womenWear;
        },
        // 男装
        menWear(){
            return this.$store.state.home.menWear;
        },
        // 童装
        childrenWear(){
            return this.$store.state.home.childrenWear;
        }
    },
    mounted() {
        commomService.loadZone().then(data => {
            let arr = []
            data.forEach((item, index) => {
                let node = {
                    value: '',
                    label: '',
                    children: []
                }
                node.value = item.code
                node.label = item.name
                if (item.subs) {
                    item.subs.forEach((subItem, i) => {
                        let subNode = {
                            value: '',
                            label: ''
                        }
                        subNode.label = subItem.name
                        subNode.value = subItem.code
                        node.children.push(subNode)
                    })
                }
                arr.push(node)
            })
            this.options = arr
        })
    },
    watch: {

    },
    methods: {
        publish() {
            this.form.showButton = false
            if (!this.form.name) {
                this.form.message = "请输入您的称呼"
                this.form.showButton = true
                return
            }
            if (!this.form.address[0] && !this.form.address[1]) {
                this.form.message = "请选择所在省市"
                this.form.showButton = true
                return
            }
            if (!this.form.mobile) {
                this.form.message = "请输入手机号码"
                this.form.showButton = true
                return
            } else {
                if (!/^[0-9]{11}$/.test(this.form.mobile)) {
                    this.form.message = "手机号码格式错误"
                    this.form.showButton = true
                    return
                }
            }
            this.form.message = ''

            commomService.applyPublisher({
                name: this.form.name,
                phone: this.form.mobile,
                provinceCode: this.form.address[0],
                cityCode: this.form.address[1]
            }).then(data => {
                this.form.message = "感谢您的信任，我们会尽快与您取得联系！"
            })
        },
        linkTags(theme){
            this.$router.push({ name: "batchList", query: { theme: theme }})
        },
        linkDetail(id){
            this.$router.push({ name: "detail", params: { id: id }})
        }
    },
    beforeRouteEnter(to, from, next) {
        next(vm => {
            // 如果页面为 Server-Side-Render 请求的结果
            // from.name 为 null
            // 该页面的 beforeRouteEnter 不重新加载数据
            if (from.name) {
                // vm.$store.dispatch(actionTypes.INIT_MODULE)
            }
        })
    },
    preFetch({ store, route }) {
        // return store.dispatch(actionTypes.INIT_MODULE)
    }
}