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
            }
        }
    },
    computed: {
        types() {
            let newTypes = this.$store.state.batchList.types;
            let all = [{ code: '', name: '全部', active: true }]
            return all.concat(newTypes)
        },
        provinces() {
            let newProvinces = this.$store.state.batchList.provinces;
            let all = [{ code: '', name: '全部', active: true }]
            return all.concat(newProvinces)
        },
        tags() {
            let newtags = this.$store.state.batchList.tags;
            let all = [{ code: '', name: '全部', active: true }]
            return all.concat(newtags)
        },
        batchs() {
            return this.$store.state.batchList.batchs;
        },
        headerIndex(){
            if(this.query.tags == "收购库存"){
                return 2
            }else{
                return 1
            }
        }

    },
    methods: {
        seeMoreProvinces() {
            this.filterVisible = !this.filterVisible;
        },
        typeLink(item) {
            let link = {};
            link.page = 1;
            if (item.code)
                link.type = item.code;
            if (this.query.provinceCode)
                link.provinceCode = this.query.provinceCode;
            if (this.query.tags)
                link.tags = encodeURIComponent(this.query.tags);
            if (this.query.searchStr)
                link.q = this.query.searchStr;
            return { name: 'batchList', query: link };
        },
        provincesLink(item) {
            let link = {};
            link.page = 1;
            if (item.code)
                link.provinceCode = item.code;
            if (this.query.type)
                link.type = this.query.type;
            if (this.query.tags)
                link.tags = encodeURIComponent(this.query.tags);
            if (this.query.searchStr)
                link.q = this.query.searchStr;
            return { name: 'batchList', query: link };
        },
        tagsLink(item){
            let link = {};
            link.page = 1;
            if (item.id)
            // 在这里给name转码
                link.tags = encodeURIComponent(item.name);
            if (this.query.type)
                link.type = this.query.type;
            if (this.query.provinceCode)
                link.provinceCode = this.query.provinceCode;
            if (this.query.searchStr)
                link.q = this.query.searchStr;
            return { name: 'batchList', query: link };
        },
        change() {
            if (this.$route.query.page) {
                this.query.page = this.$route.query.page
            } else {
                this.query.page = 1;
            }

            if (this.$route.query.type) {
                this.query.type = this.$route.query.type
            } else {
                this.query.type = "";
            }

            if (this.$route.query.provinceCode) {
                this.query.provinceCode = this.$route.query.provinceCode

            } else {
                this.query.provinceCode = "";
            }
            
            if (this.$route.query.tags) {
                this.query.tags = decodeURIComponent(this.$route.query.tags)
            } else {
                this.query.tags = "";
            }

            if (this.$route.query.q) {
                this.query.searchStr = decodeURIComponent(this.$route.query.q)
            } else {
                this.query.searchStr = "";
            }

        }
    },
    watch: {
        $route() {
            this.change();
            this.$store.dispatch(actionTypes.LOAD_BATCHS, this.query);
        }
    },
    created() {
        this.change();
        // 判断收起栏
        for (let i = 0; i < this.provinces.length; i++) {
            if (this.provinces[i].code == this.query.provinceCode) {
                if (i >= 12) {
                    this.filterVisible = false;
                }
            }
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