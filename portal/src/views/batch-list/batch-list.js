import { actionTypes } from '../../store/batch-list/batch-list-actions'
import { GoodsList, Pager, PageHeader } from '../../components'

export default {
    name: 'BatchList',
    components: {
        GoodsList,
        Pager,
        PageHeader
    },
    data() {
        return {
            filterVisible: true,
            query: {
                page: 1,
                rows: 48,
                provinceCode: '',
                cityCode: '',
                type: '',
                tags: '',
                searchStr: '',

                types:'',
                newTags:'',
                theme:''
            }
        }
    },
    computed: {
        theme(){
            let obj = [
                { code: '', name: '全部' },
                { code: '我有好货', name: '好货' },
                { code: '我要求购', name: '求购' }
            ]
            return  obj
        },
        types() {
            let newTypes =this.$store.state.batchList.types
            let all = [{ code: '', name: '全部' }]
            return all.concat(newTypes)
        },
        newTags() {
            let newTypes =this.$store.state.batchList.tags
            let all = [{ code: '', name: '全部' }]
            return all.concat(newTypes)
        },
        provinceCode() {
            let newTypes =this.$store.state.batchList.provinces
            let all = [{ code: '', name: '全部' }]
            return all.concat(newTypes)
        },
        batchs() {
            return this.$store.state.batchList.batchs;
        },
        typeObj() {
            let obj = {
                theme:{
                    // url中的key
                    urlKey: "theme",
                    // 实际显示的key
                    textKey: "类型",
                    // data中的属性名 代表url中的value
                    urlValue: "code",
                    // data中的属性名 代表实际显示的value
                    textValue: "name",
                    //  第一行显示的数量  空字符串代表不限制
                    showNumber: "",
                    // 数据
                    data: this.theme,
                },
                types: {
                    // url中的key
                    urlKey: "types",
                    // 实际显示的key
                    textKey: "分类",
                    // data中的属性名 代表url中的value
                    urlValue: "name",
                    // data中的属性名 代表实际显示的value
                    textValue: "name",
                    //  第一行显示的数量  空字符串代表不限制
                    showNumber: "",
                    // 数据
                    data: this.types,
                },
                newTags: {
                    urlKey: "newTags",
                    textKey: "标签",
                    urlValue: "name",
                    textValue: "name",
                    showNumber: "11",
                    data: this.newTags,
                },
                provinceCode: {
                    urlKey: "provinceCode",
                    textKey: "地区",
                    urlValue: "code",
                    textValue: "name",
                    showNumber: "14",
                    data: this.provinceCode,
                }
            }

            return obj;
        },
    },
    methods: {

        seeMoreProvinces() {
            this.filterVisible = !this.filterVisible
        },
        setUrl(urlKey, urlValue) {
            if (urlValue == "全部")
                urlValue = ""
            let path = this.$route.fullPath
            this.$router.push({
                path: path,
                query: {
                    [urlKey]: urlValue
                }
            })
        },
        showAll(index) {
            if (this.$refs.showAll[index].style.display == "none") {
                this.$refs.showAll[index].style.display = "block"
                this.$refs.showAllBtn[index].style.display = "none"
                this.$refs.closeAllBtn[index].style.display = "block"
            } else {
                this.$refs.showAll[index].style.display = "none"
                this.$refs.showAllBtn[index].style.display = "block"
                this.$refs.closeAllBtn[index].style.display = "none"
            }
        },
        change() {
            this.query.page = this.$route.query.page ? this.$route.query.page : 1

            this.query.types = this.$route.query.types ? this.$route.query.types : ""
            this.query.newTags = this.$route.query.newTags ? this.$route.query.newTags : ""
            this.query.theme = this.$route.query.theme ? this.$route.query.theme : ""
            this.query.provinceCode = this.$route.query.provinceCode ? this.$route.query.provinceCode : ""


            this.query.searchStr = this.$route.query.q ? this.$route.query.q : ""
        }
    },
    watch: {
        $route() {
            this.change();
            this.$store.dispatch(actionTypes.LOAD_BATCHS, this.query);
        }
    },
    mounted() {
        this.$nextTick(function() {
            let i = 0;
            for (var key in this.typeObj) {

                if (this.typeObj[key].showNumber) {
                    let j = 0;
                    for (var index in this.typeObj[key].data) {
                        if (this.typeObj[key].data[index][this.typeObj[key].urlValue] == this.$route.query[this.typeObj[key].urlKey]) {
                            if (j > this.typeObj[key].showNumber) {
                                this.$refs.showAll[i].style.display = "block"
                                this.$refs.showAllBtn[i].style.display = "none"
                                this.$refs.closeAllBtn[i].style.display = "block"
                            }
                        }
                        j++
                    }
                }
                i++
            }
        })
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