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
                this.searchkey  = this.$route.query.q
            } else {
                this.searchkey  = "";
            }
        },
    },
    methods: {
        search(value) {
            //转码
            value = value;
            this.$router.push({ name: 'batchList', query: { q: value } })
        }
    },
    mounted(){
        if (this.$route.query.q) {
            this.searchkey  = this.$route.query.q
        } else {
            this.searchkey  = "";
        }
    }
}