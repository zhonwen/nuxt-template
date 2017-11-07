var modelsMap = {

}
var models = {}

function $cloneDeep(origin) {
    if (typeof origin != 'object') {
        return origin
    }
    var cloned
    if (origin instanceof Array) {
        cloned = []
        for (var i = 0; i < origin.length; i++) {
            if (typeof origin[i] == 'object') {
                cloned[i] = $cloneDeep(origin[i])
            } else {
                cloned[i] = origin[i]
            }
        }
    } else {
        cloned = {}
        for (var j in origin) {
            if (typeof origin[j] == 'object') {
                cloned[j] = $cloneDeep(origin[j])
            } else {
                cloned[j] = origin[j]
            }
        }
    }
    return cloned
}

Object.keys(modelsMap).map(k => {
    ((modelName, model) => {
        Object.defineProperty(models, modelName, {
            get: () => {
                return $cloneDeep(model)
            }
        })
    })(k, modelsMap[k])
})

export default models