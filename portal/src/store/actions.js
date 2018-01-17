export const actionTypes = {
    INIT_MODULE: 'INIT_MODULE'
}

import { mutationTypes } from './mutations'

export const initModule = ({ commit, state, dispatch }) => {
    return Promise.all([
        // dispatch(actionTypes.LOAD_TOTALGOODS)
    ])
}



export default {
    [actionTypes.INIT_MODULE]: initModule
}