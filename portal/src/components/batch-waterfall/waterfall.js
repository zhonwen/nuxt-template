export default {
    change: function() {

        var h = [0, 0, 0, 0];

        var con = document.getElementById("con");

        var c = document.getElementsByClassName("child");

        for (var i = 0; i < c.length; i++) {

            var index = h.indexOf(Math.min.apply(Math, h));

            //改变top
            c[i].style.top = h[index] + "px";

            //更改数组
            h[index] += c[i].offsetHeight + 20;

            //更改left
            c[i].style.left = (index * 304) + "px";

        }
        //更改容器
        var max = Math.max.apply(Math, h);
        con.style.height = max + "px";
        var blankHeight = 0;

        // blank部分
        var blank = document.getElementsByClassName("blank");

        for (var j = 0; j < 4; j++) {
            blank[j].style.top = h[j] + "px";
            blank[j].style.left = (j * 304) + "px";

            // 避免blankHeight取到负数
            if ((max - h[j] - 20) >= 0) {
                blankHeight = max - h[j] - 20;
            } else {
                blankHeight = 0;
            }

            blank[j].style.height = blankHeight + "px";
        }
    }

}