require('./goods-list.less')
import $ from 'jquery'
import { mapState, mapActions } from 'vuex'
import store from '../../store'
import { router } from '../../index'

export default {
    template: require('./goods-list.html'),
    props: ['goods', 'showShop'],
    data() {
        return {}
    },
    methods: {
        pre: function() {
            alert('pre');
        },
        next: function() {
            alert('next');
        }
    },
    mounted: function() {

    }
}