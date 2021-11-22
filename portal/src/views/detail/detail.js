import { actionTypes } from '../../store/detail/detail-actions'
import { PageHeader } from '../../components'
import goodsService from '../../services/goods'
import QRCode from 'qrcode'
import {url} from "../../assets/config";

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

        },
        qrCode(){
            var canvas = this.$refs.canvas
            QRCode.toCanvas(canvas, `${url().shareUrl}?wechatShare=/detail?id=${this.$route.params.id}&t=p2w`, function (error) {
                if (error){
                    
                }
            })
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
                    bdText: "天天货清清" + goods.content,
                    bdDesc: '天天货清清',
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