export const mutationTypes = {
    SET_TOTAL: 'SET_TOTAL'
}

import { router } from '../index'

function resolveSectionMap(sections, sectionMap) {
    for (var section of sections) {
        sectionMap[section.url_path_name] = section
        resolveSectionMap(section.children, sectionMap)
    }
}

export const mutations = {
    ['router/ROUTE_CHANGED'](state, to) {
        // console.log(state.router)
    }
}

export default {
    [mutationTypes.SET_TOTAL](state, total) {
        state.totalGoods = total
    }
}