import QRCode from 'qrcode'
import {url} from "../../assets/config";

export default {
    name: 'GoodsList',
    props: ['goods', 'showShop', 'total'],
    data() {
        return {
            previewGoods: { imgs: [] },
            activeIndex: 0,
            dialogVisible: false,
            init: true,
            itemIndex: 0,
            index: 0,
            page: 1,
            is: 1,
            changePage: false,
            max: Math.ceil(this.total / 48),
            stop: false,
            showBigImg:false
        }
    },
    methods: {
        qrCode(index,id){
            console.log(this.$refs['canvas' + id])
            var canvas = this.$refs['canvas' + id][0]
            QRCode.toCanvas(canvas, `${url().shareUrl}?wechatShare=/detail?id=${id}&t=p2w`, function (error) {
                if (error){
                    
                }
            })
        },
        loading() {
            if (this.stop) {
                return;
            }
            var load = document.getElementById("loading");
            load.style.display = "none"
        },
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
        preList() {


            var load = document.getElementById("loading");
            load.style.display = "block"

            this.is = 0;
            if (this.itemIndex == 0) {
                this.changePage = true;
                this.itemIndex = 47;
                this.setLink(0);

                this.stop = true;
                return;
            }
            this.itemIndex--;
            this.previewGoods = this.goods[this.itemIndex]
            this.getActiveImage(0)
        },
        nextList() {


            var load = document.getElementById("loading");
            load.style.display = "block"

            this.is = 1;
            if (this.itemIndex == this.goods.length - 1) {
                this.changePage = true;
                this.itemIndex = 0;
                this.setLink(1);

                this.stop = true;
                return;
            }
            this.itemIndex++;
            this.previewGoods = this.goods[this.itemIndex]
            this.getActiveImage(0)
        },
        preview(itemIndex, index) {
            //获取当前选中商品
            if (this.init) {
                this.init = false
            }
            this.index = index;
            this.itemIndex = itemIndex;
            this.previewGoods = this.goods[this.itemIndex]
            this.getActiveImage(this.index)
            this.dialogVisible = true
        },
        preImg() {
            if (this.stop) {
                return;
            }

            if (this.previewGoods.imgs.length == 1) {
                return;
            }

            var load = document.getElementById("loading");
            load.style.display = "block"
            this.getActiveImage(this.activeIndex - 1)
        },
        nextImg() {
            if (this.stop) {
                return;
            }

            if (this.previewGoods.imgs.length == 1) {
                return;
            }

            var load = document.getElementById("loading");
            load.style.display = "block"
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
                // console.log("i"+i)
                // console.log("img"+index)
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
            if (event.keyCode == 38) {
                // 上一条
                if (this.stop) {
                    return;
                }
                if ((this.itemIndex == 0) && (this.page == 1)) {
                    return;
                }
                this.preList();
            }
            if (event.keyCode == 40) {
                // 下一条
                if (this.stop) {
                    return;
                }
                if ((this.itemIndex == this.goods.length - 1) && (this.page == this.max)) {
                    return;
                }
                this.nextList();
            }
        },
        open() {
            this.showBigImg = true
            addEventListener('keydown', this.keyDown);
        },
        close() {
            this.showBigImg =false
            removeEventListener('keydown', this.keyDown);
        },
        setLink(is) {
            let link = this.$route.fullPath;
            var value = this.$route.query.page ? this.$route.query.page : 1;

            if (is == 0) {
                value--;
            } else if (is == 1) {
                value++;
            }

            if (link.indexOf("?") > 0) {
                if (link.indexOf("page=") > 0) {
                    link = link.replace(/(?![?&])(page)=\w+/gi, "page=" + value);
                } else {
                    link += '&page=' + value;
                }
            } else {
                link += '?page=' + value;
            }
            this.$router.replace(link);
        }
    },
    watch: {
        $route() {
            this.page = this.$route.query.page ? this.$route.query.page : 1;


        },
        goods: function(val) {
            if(this.goods[0]){
                if (this.goods[0].showLeft == undefined) {
                    for (var index in this.goods) {
                        this.$set(this.goods[index], "showLeft", false);
                        this.$set(this.goods[index], "showRight", true);
                    }
                }
            }


            this.stop = false;

            if (this.dialogVisible) {
                if (this.is == 0) {
                    if (this.changePage) {
                        this.changePage = false;
                        // this.itemIndex = this.goods.length - 1;
                        this.previewGoods = this.goods[this.itemIndex]
                            // this.previewGoods = this.goods[47]
                        this.getActiveImage(0)
                    }
                } else if (this.is == 1) {
                    if (this.changePage) {
                        this.changePage = false;
                        this.previewGoods = this.goods[0]
                        this.getActiveImage(0)
                    }
                }
            }
        },
        dialogVisible: function() {
            this.changePage = false;
        }
    },
    created: function() {
        this.page = this.$route.query.page ? this.$route.query.page : 1;
    },
    mounted: function() {
        for (var index in this.goods) {
            this.$set(this.goods[index], "showLeft", false);
            this.$set(this.goods[index], "showRight", true);
        }
    }
}