require('./batch.less')

import { mapState } from 'vuex'
import store from '../../store'
import { actionTypes } from '../../store/batch/batch-actions'
import top from "../../components/back-top.js"

export default {
    template: require('./batch.html'),
    components: {

    },
    data() {
        return {
            dialogVisible: false,
            content: {},
            contentIndex: null,
            pre: false,
            next: false
        }
    },
    computed: {
        ...mapState({
            detail: state => state.batch.detail,
            shopRecommands: state => state.batch.shopRecommands,
            recommands: state => state.batch.recommands,
            goods: state => state.batch.goods,
            goodsLen: state => state.batch.goods.rows.length
        })
    },
    methods: {
        seeMore(index) {
            this.content = this.goods.rows[index]
            this.contentIndex = index
            this.checkChange(index)
            this.dialogVisible = true
            setTimeout(function() {
                top.backTopToElement('.el-dialog__wrapper')
            }, 0);   
        },
        preGoods() {
            if (this.contentIndex > 0) {
                this.contentIndex -= 1
                this.content = this.goods.rows[this.contentIndex]
            }
            this.checkChange(this.contentIndex);
            top.backTopToElement('.el-dialog__wrapper');
        },
        nextGoods() {         
            if (this.contentIndex < (this.goodsLen - 1)) {
                this.contentIndex += 1
                this.content = this.goods.rows[this.contentIndex]
            }
            this.checkChange(this.contentIndex);
            top.backTopToElement('.el-dialog__wrapper')
        },
        checkChange(index) {
            if (index > 0) {
                this.pre = true
            } else {
                this.pre = false
            }
            if (index < (this.goodsLen - 1)) {
                this.next = true
            } else {
                this.next = false
            }
        },
        keyDown(){
            if (event.keyCode == 37 ) {
                this.preGoods();
            }
            if (event.keyCode == 39 ) {
                this.nextGoods();
            }
        }
        ,
        open(){
            addEventListener('keydown',this.keyDown);
        },
        close(){
            removeEventListener('keydown',this.keyDown);
        }
    },
    watch: {
        $route() {
            store.dispatch(actionTypes.INIT_MODULE)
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
    mounted() {
        window._bd_share_config = {
            common: {
                bdText: "驼群服饰-" + this.detail.name,
                bdDesc: '驼群服饰',
                bdUrl: window.location.href,
                bdPic: this.detail.cover,
                bdMiniList: ['tsina', 'qzone', 'weixin', 'tqq', 'copy', 'mshare'],
                bdMini: '2',
                bdStyle: "none"
            },
            share: [{
                "bdSize": 16
            }]
        }


        //百度分享重置初始化
        if (window._bd_share_main) {

            window._bd_share_main.init();
        }

    },
    preFetch(store) {
        return store.dispatch(actionTypes.INIT_MODULE)
    }
}