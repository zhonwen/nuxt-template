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
            this.$router.push({ name: 'batchList', params: { q: value } })
        }
    }
}