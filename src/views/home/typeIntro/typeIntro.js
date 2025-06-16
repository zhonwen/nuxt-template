export default {
    name: 'TypeIntro',
    props: ["title", "type", "data"],
    data() {
        return {
           
        }
    },
    computed: {
       
    },
    component: {

    },
    methods: {
      linkType(){
        this.$router.push({ name: "batchList", query: { types: this.type }})
      },
      linkDetail(id){
        this.$router.push({ name: "detail", params: { id: id }})
      }
    }
}
