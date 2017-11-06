export default {
    name: 'imgPreview',
    props: ['fileId', 'width', 'multiple', 'scale'],
    template: require('./img-preview.html'),
    computed: {
        url() {
            let imgWidth = this.width * this.multiple
            let imgHeight = this.imgWidth
            let url = ''
            if (this.width == "max") {
                url = `/pub/file/previewImg/${this.fileId}`
            } else {
                switch (this.scale) {
                    case "1": //列表1:1图片
                        imgHeight = this.width * this.multiple * 1
                        break
                    case "2": //活动 4:1 图片
                        imgHeight = Math.floor(this.width * this.multiple * 0.25)
                        break
                    case "3":
                        imgHeight = Math.floor(this.width * this.multiple * 0.5)
                        break
                }
                url = `/pub/file/image/${this.fileId}/${imgWidth}x${imgHeight}/get`
            }
            return url
        }
    }
}