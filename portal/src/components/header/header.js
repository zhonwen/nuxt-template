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
    methods: {
        search(value) {
            //转码
            value = encodeURIComponent(value);
            this.$router.push({ name: 'batchList', query: { q: value } })
        }
    }
}