require('./batch-list.less')

import { mapState } from 'vuex'
import store from '../../store'
import { actionTypes } from '../../store/batch-list/batch-list-actions'
import Waterfall from '../../components/batch-waterfall/batch-waterfall'
import Pager from '../../components/pager/pager'

export default {
    name: 'BatchList',
    template: require('./batch-list.html'),
    components: {
        Waterfall,
        Pager
    },
    data() {
        return {
            filterVisible: true,
            query: {
                page: 1,
                rows: 48,
                provinceCode: '',
                cityCode: '',
                type: ''
            }
        }
    },
    computed: {
        ...mapState({
            types: state => {
                var newTypes = state.batchList.types;
                var all = [{ code: '', name: '全部', active: true }]
                return all.concat(newTypes)
            },
            provinces: state => {
                var newProvinces = state.batchList.provinces;
                var all = [{ code: '', name: '全部', active: true }]
                return all.concat(newProvinces)
            },
            batchs: state => state.batchList.batchs
        })
       
    },
    methods: {
        seeMoreProvinces() {
            this.filterVisible = !this.filterVisible;
        },
        typeLink(item){
            let link = {};
            link.page = 1;
            if(item.code)
                link.type = item.code;
            if(this.query.provinceCode)   
                link.provinceCode = this.query.provinceCode;
           return {name:'batchList',query: link};
        },
        provincesLink(item){
            let link = {};
            link.page = 1;
            if(this.query.type)
                link.type = this.query.type;
            if(item.code)   
                link.provinceCode = item.code;
            return {name:'batchList',query: link};
        },
        change(){
            if(this.$route.query.page){
                this.query.page = this.$route.query.page
            }else{
                this.query.page = 1;
            }
        
            if(this.$route.query.type){
                this.query.type = this.$route.query.type
            }else{
                this.query.type = "";
            }
        
            if(this.$route.query.provinceCode){
                this.query.provinceCode = this.$route.query.provinceCode
                
            }else{
                this.query.provinceCode = "";
            }
        }
    },
    watch: {
        
        $route() {          
            
            this.change();
            store.dispatch(actionTypes.LOAD_BATCHS,this.query);
        }
    },
    created(){
        this.change();
        // 判断收起栏
        for(let i = 0;i<this.provinces.length;i++){
            if(this.provinces[i].code == this.query.provinceCode){
                if(i >= 12 ){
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
                
                store.dispatch(actionTypes.INIT_MODULE)
            }
        })
    },
    preFetch(store) {
        
        return store.dispatch(actionTypes.INIT_MODULE)
    }
}