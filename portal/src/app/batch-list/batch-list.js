require('./batch-list.less')

import { mapState } from 'vuex'
import store from '../../store'
import { actionTypes } from '../../store/batch-list/batch-list-actions'
import GoodsList from '../../components/goods-list/goods-list'
import Pager from '../../components/pager/pager'

export default {
    name: 'BatchList',
    template: require('./batch-list.html'),
    components: {
        GoodsList,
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
            batchs: state => {
                var goods = {
                    rows: [{
                        id: '8a8a5c565f4dfcfa015f528246d70085',
                        name: '海淘小店',
                        province: '上海',
                        city: '长宁',
                        time: '2小时前',
                        publishTime: '2017-10-30 13:00',
                        des: '怎样才能买到好看的衬衫 | 韩版女装',
                        imgs: [
                            { url: 'http://otlfmrrcy.bkt.clouddn.com/tmp_66f4acba4b63f88162b6187cae454e56ad3ad1af07acee28.jpg', des: '' },
                            { url: 'http://otlfmrrcy.bkt.clouddn.com/tmp_83fb332a550ba4dff6c9a89a66d783c64f3d652a8223850c.jpg', des: '' },
                            { url: 'http://otlfmrrcy.bkt.clouddn.com/tmp_81b0d2f88a0c606c3644cc232c2ee5636f1e7e58619f89d2.jpg', des: '' },
                            { url: 'http://otlfmrrcy.bkt.clouddn.com/tmp_4c1965cb7f4881f88772944edf57c748e69521aa6486baf8.jpg', des: '' },
                            { url: 'http://otlfmrrcy.bkt.clouddn.com/tmp_13b9343e17f9e5334fb8667074000a1a7c4b194aad2a3de3.jpg', des: '' },
                            { url: 'http://otlfmrrcy.bkt.clouddn.com/tmp_eece551e46367f4cbb6c12aa584470bf3085c08f4560a9e6.jpg', des: '' },
                            { url: 'http://otlfmrrcy.bkt.clouddn.com/tmp_eece551e46367f4cbb6c12aa584470bf3085c08f4560a9e6.jpg', des: '' },
                            { url: 'http://otlfmrrcy.bkt.clouddn.com/tmp_5b25243ac3ee88a88ee29fb67f9c596732559ccf2dc75eee.jpg', des: '' },
                            { url: 'http://otlfmrrcy.bkt.clouddn.com/tmp_abe8e9fb6821c3fc91cf6849f541261da186e02f3fc54cf4.jpg', des: '' }
                        ]
                    }],
                    total: 20
                }
                return goods;
            }
        })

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
            return { name: 'batchList', query: link };
        },
        provincesLink(item) {
            let link = {};
            link.page = 1;
            if (this.query.type)
                link.type = this.query.type;
            if (item.code)
                link.provinceCode = item.code;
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
        }
    },
    watch: {

        $route() {

            this.change();
            store.dispatch(actionTypes.LOAD_BATCHS, this.query);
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

                store.dispatch(actionTypes.INIT_MODULE)
            }
        })
    },
    preFetch(store) {

        return store.dispatch(actionTypes.INIT_MODULE)
    }
}