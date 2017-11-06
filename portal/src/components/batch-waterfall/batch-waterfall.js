require('./batch-waterfall.less')

import { mapState, mapActions } from 'vuex'
import { actionTypes } from '../../store/actions'
import store from '../../store'
import waterfall from "./waterfall.js"

import { router } from '../../index'

export default {
    template: require('./batch-waterfall.html'),
    component: {

    },
    data() {
        return {
            imgLength: 0,
            firstImgLoad: true,
            changed: false
        }
    },
    methods: {
        imageLoaded() {
            this.imgLength--;
            if (this.imgLength == 0) {
                this.changed = true;
                waterfall.change();
            }
            if (this.firstImgLoad) {
                this.firstImgLoad = false;
                setTimeout(function() {
                    if (!this.changed) {
                        waterfall.change();
                    }
                }, 6000);
            }
        }
    },
    watch: {
        merchantBatchs: function() {
            this.imgLength = this.merchantBatchs.rows.length;
            this.firstImgLoad = true;
            this.changed = false;
        }
    },
    mounted: function() {
        this.imgLength = this.merchantBatchs.rows.length;
        this.firstImgLoad = true;
        this.changed = false;
    },
    props: ["merchantBatchs", "showShop"]
}