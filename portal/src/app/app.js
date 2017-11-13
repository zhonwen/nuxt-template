// require('pace-progress/themes/blue/pace-theme-minimal.css')
require('./app.less')
import eventBus from '../event-bus'

import PageHeader from '../components/header/header'
import PageFooter from '../components/footer/footer'
import { actionTypes } from '../store/actions'

// common components
// vuex
import { mapState } from 'vuex'
// store

import store from '../store'

import top from "../components/back-top.js"


export default {
    template: require('./app.html'),
    data() {
        return {
            transitionName: 'slide-left',
            isMounted: false
        }
    },
    components: {
        PageHeader,
        PageFooter
    },
    computed: mapState({

    }),
    methods: {
        preFetch(store) {
            // this.$nextTick(function () {
            //   $('[data-toggle="tooltip"]').tooltip()
            // })
            return store.dispatch(actionTypes.INIT_MODULE)
        }
    },
    watch: {
        '$route' (to, from) {
            const toDepth = to.path.split('/').length
            const fromDepth = from.path.split('/').length
            this.transitionName = toDepth < fromDepth ? 'slide-right' : 'slide-left'
        }
    },
    beforeMount() {
        var load = document.getElementById("load");
        load.style.display = "none"
    },
    mounted() {
        this.isMounted = true;
        // var Page = require('pace-progress')
        // Pace.start()

        top.backTop();

        // 引入百度分享插件
        0[(document.getElementsByTagName('head')[0] || body).appendChild(document.createElement('script')).src = 'http://bdimg.share.baidu.com/static/api/js/share.js?v=89860593.js?cdnversion=' + ~(-new Date() / 36e5)];
    }
}