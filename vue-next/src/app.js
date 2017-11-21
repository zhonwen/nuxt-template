import Vue from 'vue'
import App from './App.vue'
import { createStore } from './store'
import { actionTypes } from './store/actions'
import { createRouter } from './router'
import Utils from './components/utils'
import { sync } from 'vuex-router-sync'
import { PageHeader, PageFooter } from './components'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import top from './components/back-top'

Vue.use(Utils)
Vue.use(ElementUI)

export function createApp() {
    const store = createStore()
    const router = createRouter()

    sync(store, router)
        //app不能使用components,data,computed
    Vue.component('PageHeader', PageHeader)
    Vue.component('PageFooter', PageFooter)

    const app = new Vue({
        name: 'App',
        methods: {
            preFetch({ store, route }) {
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
            // var load = document.getElementById("load");
            // load.style.display = "none"
        },
        mounted() {
            this.isMounted = true;
            // 引入百度分享插件
            0[(document.getElementsByTagName('head')[0] || body).appendChild(document.createElement('script')).src = 'http://bdimg.share.baidu.com/static/api/js/share.js?v=89860593.js?cdnversion=' + ~(-new Date() / 36e5)];

            top.backTop()
        },
        router,
        store,
        render: h => h(App)
    })

    return { app, router, store }
}