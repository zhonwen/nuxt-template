require('./goods-list.less')
import $ from 'jquery'

import { mapState, mapActions } from 'vuex'
import store from '../../store'
import { router } from '../../index'
import Util from '../utils'



export default {
    template: require('./goods-list.html'),
    props: ['goods', 'showShop'],
    data() {
        return {
            previewGoods: { imgs: [] },
            activeIndex: 0,
            dialogVisible: false,
            init: true
        }
    },
    filters: {

    },
    methods: {
        pre(index) {
            var img = document.getElementById('item' + index);
            img.style.marginLeft = "0px";
            this.goods[index].showLeft = false;
            this.goods[index].showRight = true;
        },
        next(index) {
            var img = document.getElementById('item' + index);
            var length = img.getElementsByClassName("item").length;
            if (length == 7) {
                img.style.marginLeft = "-58px";
            } else if (length == 8) {
                img.style.marginLeft = "-236px";
            } else {
                img.style.marginLeft = "-414px";
            }
            this.goods[index].showLeft = true;
            this.goods[index].showRight = false;
        },
        preview(itemIndex, index) {
            //获取当前选中商品
            if (this.init) {
                this.init = false
            }
            this.previewGoods = this.goods[itemIndex]
            this.getActiveImage(index)
            this.dialogVisible = true
        },
        preImg() {
            this.getActiveImage(this.activeIndex - 1)
        },
        nextImg() {
            this.getActiveImage(this.activeIndex + 1)
        },
        imgEvent(index) {
            this.getActiveImage(index)
        },
        getActiveImage(index) {
            if (index >= this.previewGoods.imgs.length) {
                index = 0;
            } else if (index < 0) {
                index = this.previewGoods.imgs.length - 1;
            }
            this.previewGoods.imgs.forEach(function(img, i) {
                if (i == index) {
                    img.active = true;
                } else {
                    img.active = false;
                }
            }, this)
            this.activeIndex = index;
        },
        keyDown() {
            if (event.keyCode == 37) {
                this.preImg();
            }
            if (event.keyCode == 39) {
                this.nextImg();
            }
        },
        open() {
            addEventListener('keydown', this.keyDown);
        },
        close() {
            removeEventListener('keydown', this.keyDown);
        }
    },
    mounted: function() {
        for (var index in this.goods) {
            this.$set(this.goods[index], "showLeft", false);
            this.$set(this.goods[index], "showRight", true);
        }
    }
}