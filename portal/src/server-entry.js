import loglevel from 'loglevel'
loglevel.setLevel('trace')

import moment from 'moment'
import { app, router, store } from './index'
import { Headers } from './services/api'

export default context => {
    var logger = context.logger

    Headers.cookie = context.cookie
    store.state.cookie = context.cookie
    Headers['X-Page-Id'] = context.reqId
    store.state.reqId = context.reqId

    const start = new Date()
    router.push(context.url)
    logger.info(`url ${context.url}`)

    return app.preFetch(store).then(() => {
        return Promise.all(router.getMatchedComponents().map(component => {
            console.log(component.name)
            if (component.preFetch) {
                return component.preFetch(store)
            }
        })).then(() => {
            const end = new Date()
            logger.info(`data pre-fetch: ${end - start}ms`)
            context.initialState = store.state
            return app
        })
    }).catch((e) => {
        // logger.error('preFetch error', e, e.stack)
        context.initialState = store.state
        return app
    })
}