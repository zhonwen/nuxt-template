import $ from "jquery";

export default {
    install: function(Vue, options) {
        // 页面title设置,使用方式：<div v-title data-title="标题内容">……组件内的内容</div>
        Vue.directive('title', {
            inserted: function(el, binding) {
                document.title = el.dataset.title
            }
        })

        //过滤器
        Vue.filter('formatterDate', function(value, format) {
            if (!value) { return '' }
            value = value.replace('T', ' ');
            switch (typeof value) {
                case "string":
                    value = new Date(value.replace(/-/g, "/"));
                    break;
                case "number":
                    value = new Date(value);
                    break;
            }
            if (!value instanceof Date) return '';
            var dict = {
                "yyyy": value.getFullYear(),
                "MM": ("" + (value.getMonth() + 101)).substr(1),
                "dd": ("" + (value.getDate() + 100)).substr(1),
                "HH": ("" + (value.getHours() + 100)).substr(1),
                "mm": ("" + (value.getMinutes() + 100)).substr(1),
                "ss": ("" + (value.getSeconds() + 100)).substr(1),
                "M": value.getMonth() + 1,
                "d": value.getDate(),
                "H": value.getHours(),
                "m": value.getMinutes(),
                "s": value.getSeconds()

            };
            for (var k in dict) {
                if (format.indexOf(k) >= 0) {
                    format = format.replace(k, dict[k]);
                }
            }
            return format;
        })

        Vue.filter('formatterDecimal', function(value) {
            if (!value) { return '' }
            if (!/^(\+|-)?(\d+)(\.\d+)?$/.test(value)) {
                return value;
            }
            var a = RegExp.$1,
                b = RegExp.$2,
                c = RegExp.$3;
            var re = new RegExp();
            re.compile("(\\d)(\\d{3})(,|$)");
            while (re.test(b)) {
                b = b.replace(re, "$1,$2$3");
            }
            return a + "" + b + "" + c;
        })
        Vue.filter('formatterCount', function(value) {
            if (!value) { return '0' }
            switch (typeof value) {
                case "number":
                    value = value.toString()
                    break
            }
            if (value.length > 5) {
                value = value.substr(0, value.length - 4) + 'w'
            }
            return value
        })

        Vue.filter('emoji', function(value) {
            if (!value) { return '' }
            var qqfaceMap = { "[微笑]": "0", "[撇嘴]": "1", "[色]": "2", "[发呆]": "3", "[得意]": "4", "[流泪]": "5", "[害羞]": "6", "[闭嘴]": "7", "[睡]": "8", "[大哭]": "9", "[尴尬]": "10", "[发怒]": "11", "[调皮]": "12", "[呲牙]": "13", "[惊讶]": "14", "[难过]": "15", "[酷]": "16", "[冷汗]": "17", "[抓狂]": "18", "[吐]": "19", "[偷笑]": "20", "[可爱]": "21", "[白眼]": "22", "[傲慢]": "23", "[饥饿]": "24", "[困]": "25", "[惊恐]": "26", "[流汗]": "27", "[憨笑]": "28", "[大兵]": "29", "[努力]": "30", "[咒骂]": "31", "[疑问]": "32", "[嘘]": "33", "[晕]": "34", "[折磨]": "35", "[衰]": "36", "[骷髅]": "37", "[敲打]": "38", "[再见]": "39", "[擦汗]": "40", "[抠鼻]": "41", "[鼓掌]": "42", "[溴大了]": "43", "[坏笑]": "44", "[左哼哼]": "45", "[右哼哼]": "46", "[哈欠]": "47", "[鄙视]": "48", "[委屈]": "49", "[快哭了]": "50", "[阴险]": "51", "[亲亲]": "52", "[吓]": "53", "[可怜]": "54", "[菜刀]": "55", "[西瓜]": "56", "[啤酒]": "57", "[篮球]": "58", "[乒乓]": "59", "[咖啡]": "60", "[饭]": "61", "[猪头]": "62", "[玫瑰]": "63", "[凋谢]": "64", "[示爱]": "65", "[爱心]": "66", "[心碎]": "67", "[蛋糕]": "68", "[闪电]": "69", "[炸弹]": "70", "[刀]": "71", "[足球]": "72", "[瓢虫]": "73", "[便便]": "74", "[月亮]": "75", "[太阳]": "76", "[礼物]": "77", "[拥抱]": "78", "[强]": "79", "[弱]": "80", "[握手]": "81", "[胜利]": "82", "[抱拳]": "83", "[勾引]": "84", "[拳头]": "85", "[差劲]": "86", "[爱你]": "87", "[No]": "88", "[Ok]": "89", "[爱情]": "90", "[飞吻]": "91", "[跳舞]": "92", "[发抖]": "93", "[怄火]": "94", "[转圈]": "95", "[磕头]": "96", "[回头]": "97", "[跳绳]": "98", "[挥手]": "99", "[激动]": "100", "[街舞]": "101", "[献吻]": "102", "[左太极]": "103", "[右太极]": "104" };
            var str = /\[微笑\]|\[撇嘴\]|\[色\]|\[发呆\]|\[得意\]|\[流泪\]|\[害羞\]|\[闭嘴\]|\[睡\]|\[大哭\]|\[尴尬\]|\[发怒\]|\[调皮\]|\[呲牙\]|\[惊讶\]|\[难过\]|\[酷\]|\[冷汗\]|\[抓狂\]|\[吐\]|\[偷笑\]|\[可爱\]|\[白眼\]|\[傲慢\]|\[饥饿\]|\[困\]|\[惊恐\]|\[流汗\]|\[憨笑\]|\[大兵\]|\[努力\]|\[咒骂\]|\[疑问\]|\[嘘\]|\[晕\]|\[折磨\]|\[衰\]|\[骷髅\]|\[敲打\]|\[再见\]|\[擦汗\]|\[抠鼻\]|\[鼓掌\]|\[溴大了\]|\[坏笑\]|\[左哼哼\]|\[右哼哼\]|\[哈欠\]|\[鄙视\]|\[委屈\]|\[快哭了\]|\[阴险\]|\[亲亲\]|\[吓\]|\[可怜\]|\[菜刀\]|\[西瓜\]|\[啤酒\]|\[篮球\]|\[乒乓\]|\[咖啡\]|\[饭\]|\[猪头\]|\[玫瑰\]|\[凋谢\]|\[示爱\]|\[爱心\]|\[心碎\]|\[蛋糕\]|\[闪电\]|\[炸弹\]|\[刀\]|\[足球\]|\[瓢虫\]|\[便便\]|\[月亮\]|\[太阳\]|\[礼物\]|\[拥抱\]|\[强\]|\[弱\]|\[握手\]|\[胜利\]|\[抱拳\]|\[勾引\]|\[拳头\]|\[差劲\]|\[爱你\]|\[No\]|\[Ok\]|\[爱情\]|\[飞吻\]|\[跳舞\]|\[发抖\]|\[怄火\]|\[转圈\]|\[磕头\]|\[回头\]|\[跳绳\]|\[挥手\]|\[激动\]|\[街舞\]|\[献吻\]|\[左太极\]|\[右太极\]/g;
            var reg = new RegExp(str, 'g');
            return value.replace(str, function(r) {
                return '<i class="qqface qqface_' + qqfaceMap[r] + '"></i>';
            })
        })

        Vue.filter('imgQuality', function(value, width, height, q) {
            return value + "?imageView2/0/w/" + width + "/h/" + height + "/q/" + q;
        })

        Vue.backTop = function () {
            $("#top").hover(function() {
                $("#backTop").css("display", "none");
                $("#backTopHover").css("display", "block");
            }, function() {
                $("#backTop").css("display", "block");
                $("#backTopHover").css("display", "none");
            });
    
            $('#top').hide();
    
            $(window).scroll(function() {
                if ($(this).scrollTop() > 1) {
                    $('#top').fadeIn();
                } else {
                    $('#top').fadeOut();
                }
            });
    
            $('#top').click(function() {
                $('html ,body').animate({ scrollTop: 0 }, 300);
                return false;
            });
          }
        
    },
}