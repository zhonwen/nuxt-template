require('./header.less')

import { mapState, mapActions } from 'vuex'
import { actionTypes } from '../../store/actions'
import store from '../../store'

import { router } from '../../index'


export default {
    template: require('./header.html'),
    component: {

    },
    computed: {
        ...mapState({
            totalGoods: state => state.totalGoods
        })
    },
    methods: {

    },
    // watch: {
    //     $route() {
    //         store.dispatch(actionTypes.LOAD_TOTALGOODS)
    //     }
    // },
    beforeRouteEnter(to, from, next) {
        next(vm => {
            // 如果页面为 Server-Side-Render 请求的结果
            // from.name 为 null
            // 该页面的 beforeRouteEnter 不重新加载数据
            if (from.name) {
                store.dispatch(actionTypes.LOAD_TOTALGOODS)
            }
        })
    },
    preFetch(store) {
        return store.dispatch(actionTypes.LOAD_TOTALGOODS)
    }
}