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
    }
}