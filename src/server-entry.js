import { createApp } from './app'

const isDev = process.env.NODE_ENV !== 'production'

export default context => {
  return new Promise((resolve, reject) => {
    const s = isDev && Date.now()
    const { app, router, store } = createApp()

    const { url } = context
    const { fullPath } = router.resolve(url).route

    if (fullPath !== url) {
      return reject({ url: fullPath })
    }

    router.push(url)

    router.onReady(() => {
      const matchedComponents = router.getMatchedComponents()
      if (!matchedComponents.length) {
        return reject({ code: 404 })
      }


    //   return app.preFetch({
    //     store,
    //     route: router.currentRoute
    //   }).then(() => {
    //     return Promise.all(matchedComponents.map(component => {
    //         console.log(component.name)
    //         if (component.preFetch) {
    //             return component.preFetch(store)
    //         }
    //     })).then(() => {
    //         const end = new Date()
    //         console.log(`data pre-fetch: ${end - start}ms`)
    //         context.initialState = store.state
    //         return app
    //     })
    // }).catch((e) => {
    //     context.initialState = store.state
    //     return app
    // })

      app.preFetch({
        store,
        route: router.currentRoute
      }).then(() => {
        return Promise.all(matchedComponents.map(({ preFetch }) => preFetch && preFetch({
          store,
          route: router.currentRoute
        }))).then(() => {
          isDev && console.log(`data pre-fetch: ${Date.now() - s}ms`)
          context.state = store.state
          resolve(app)
        }).catch(reject)
      })

    }, reject)
  })
}
