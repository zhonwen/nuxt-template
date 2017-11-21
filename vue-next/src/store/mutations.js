export const mutationTypes = {
  SET_TOTAL: 'SET_TOTAL'
}

export default {
  [mutationTypes.SET_TOTAL](state, total) {
      state.totalGoods = total
  }
}
