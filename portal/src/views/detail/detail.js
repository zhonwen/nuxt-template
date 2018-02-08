import { actionTypes } from '../../store/detail/detail-actions'
import { PageHeader } from '../../components'
import goodsService from '../../services/goods'

export default {
    name: 'detail',
    components: {
        PageHeader
    },
    data() {
        return {
            bigImg: {},
            goods:{}
        }
    },
    computed: {

    },
    methods: {
        imgEvent(index) {
            this.bigImg = this.goods.imgs[index]
        },
        getActiveData(index) {

        }
    },
    watch:{
        
    },
    mounted() {
        let that = this
        return goodsService.loadGood(this.$route.params.id).then(goods => {
            that.goods = goods

            window._bd_share_config = {
                common: {
                    bdText: "货清清" + goods.content,
                    bdDesc: '货清清',
                    bdUrl: window.location.href,
                    bdPic: goods.cover,
                    bdMiniList: ['tsina', 'qzone', 'weixin', 'tqq', 'copy', 'mshare'],
                    bdMini: '2',
                    bdStyle: "none"
                },
                share: [{
                    "bdSize": 16
                }]
            }
    
            setTimeout(() => {
                 //百度分享重置初始化
                if (window._bd_share_main) {
        
                    window._bd_share_main.init();
                }
            }, 0);
        });

    },
    created() {

    }
}