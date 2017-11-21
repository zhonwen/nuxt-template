import $ from "jquery";

export default {
    backTopToElement: function(element) {
        let e = $(element);
        e.get(0).scrollTo(0, 0);
    },
    backTop: function() {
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
}