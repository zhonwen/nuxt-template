export default {
    name: "PageHeader",
    props: ['index'],
    data() {
        return {
            searchkey: ''
        }
    },
    computed: {

    },
    watch: {
        $route() {
            if (this.$route.query.q) {
                this.searchkey  = decodeURIComponent(this.$route.query.q)
            } else {
                this.searchkey  = "";
            }
        },
    },
    methods: {
        search(value) {
            //转码
            value = encodeURIComponent(value);
            this.$router.push({ name: 'batchList', query: { q: value } })
        }
    },
    mounted(){
        if (this.$route.query.q) {
            this.searchkey  = decodeURIComponent(this.$route.query.q)
        } else {
            this.searchkey  = "";
        }
    }
}