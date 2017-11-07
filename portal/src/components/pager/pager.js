require('./pager.less')

export default {
    template: require('./pager.html'),
    props: ["pageSize", "current", "total"],
    data() {
        return {
            items_per_page: 48,
            num_display_entries: 9,
            current_page: 1,
            num_edge_entries: 2,
            link_to: "#",
            prev_text: "上一页",
            next_text: "下一页",
            ellipse_text: "...",
            prev_show_always: false,
            next_show_always: false
        }
    },
    computed: {
        pages() {
            let pageArray = [];
            var items_per_page = this.pageSize
            var current_page = parseInt(this.current)
                //最大计算最大分页显示数目
            var np = Math.ceil(this.total / this.pageSize)

            //极端分页的起始和结束点，这取决于current_page 和 num_display_entries.
            var ne_half = Math.ceil(this.num_display_entries / 2);
            var upper_limit = np - this.num_display_entries;
            var start = current_page > ne_half ? Math.max(Math.min(current_page - ne_half, upper_limit), 0) : 0;
            var end = current_page > ne_half ? Math.min(current_page + ne_half, np) : Math.min(this.num_display_entries, np);

            // 产生"Previous"-链接
            if (this.prev_text && (current_page > 1 || this.prev_show_always)) {
                pageArray.push({ link: this.getLink(current_page - 1), text: this.prev_text, classes: 'prev' })
            }
            // 产生起始点
            if (start > 0 && this.num_edge_entries > 0) {
                let end = Math.min(this.num_edge_entries, start)
                for (let i = 0; i < end; i++) {
                    if (i == current_page - 1) {
                        pageArray.push({ link: '', text: i + 1, classes: 'active' })
                    } else {
                        pageArray.push({ link: this.getLink(i + 1), text: i + 1 })
                    }
                }
                if (this.num_edge_entries < start && this.ellipse_text) {
                    pageArray.push({ link: '', text: this.ellipse_text, classes: 'ellipse' })
                }
            }
            // 产生内部的些链接
            for (let i = start; i < end; i++) {
                if (i == current_page - 1) {
                    pageArray.push({ link: '', text: i + 1, classes: 'active' })
                } else {
                    pageArray.push({ link: this.getLink(i + 1), text: i + 1 })
                }
            }
            // 产生结束点
            if (end < np && this.num_edge_entries > 0) {
                if (np - this.num_edge_entries > end && this.ellipse_text) {
                    pageArray.push({ link: '', text: this.ellipse_text, classes: 'ellipse' })
                }
                var begin = Math.max(np - this.num_edge_entries, end);
                for (let i = begin; i < np; i++) {
                    if (i == current_page - 1) {
                        pageArray.push({ link: '', text: i + 1, classes: 'active' })
                    } else {
                        pageArray.push({ link: this.getLink(i + 1), text: i + 1 })
                    }
                }
            }
            // 产生 "Next"-链接
            if (this.next_text && (current_page < np || this.next_show_always)) {
                pageArray.push({ link: this.getLink(current_page + 1), text: this.next_text, classes: 'next' })
            }
            return pageArray;
        }
    },
    component: {

    },
    methods: {
        getLink(value) {
            let link = this.$route.fullPath;
            
            if (link.indexOf("?") > 0) {
                if(link.indexOf("page=") > 0){
                    link=link.replace(/(?![?&])(page)=\w+/gi,"page="+value);
                }else{
                    link += '&page=' + value;
                }           
            }else{
                link += '?page=' + value;
            }
            return link
        }
    }
}