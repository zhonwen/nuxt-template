"use strict";

process.env.VUE_ENV = 'server'
const isProd = process.env.NODE_ENV === 'production'

const fs = require('fs')
const path = require('path')
const resolve = file => path.resolve(__dirname, file)
const cookieParser = require('cookie-parser')
const requestId = require('request-id/express')
const shortid = require('shortid')
const moment = require('moment')
const express = require('express')
const favicon = require('serve-favicon')
const serialize = require('serialize-javascript')

// https://github.com/vuejs/vue/blob/next/packages/vue-server-renderer/README.md#why-use-bundlerenderer
const createBundleRenderer = require('vue-server-renderer').createBundleRenderer

const app = express()
app.use(cookieParser())
app.use(requestId({
    generator: () => shortid.generate()
}))

var config = require('../config')
var proxyTable = config.dev.proxyTable
var proxyMiddleware = require('http-proxy-middleware')
Object.keys(proxyTable).forEach(function(context) {
    var options = proxyTable[context]
    if (typeof options === 'string') {
        options = { target: options }
    }
    options.changeOrigin = true
    options.pathRewrite = function(path, req) {
        // if (path.indexOf('/mock') > -1) {
        //     path = path.replace('/mock/api', '')
        // } else if (path.indexOf('/download') > -1) {
        //     path = path.replace('/download', '')
        // } else {
        //     path = path.replace('/api', '/api/v1')
        // }
        var logger = require('./logger')('PROXY')
        logger.info(path)
        return path
    }
    app.use(proxyMiddleware(context, options))
})

const html = (() => {
    const template = fs.readFileSync(resolve('./index.html'), 'utf-8')
    const i = template.indexOf('{{ APP }}')
    const style = ''
    return {
        head: template.slice(0, i).replace('{{ STYLE }}', style),
        tail: template.slice(i + '{{ APP }}'.length)
    }
})()

// setup the server renderer, depending on dev/prod environment
let renderer
if (isProd) {
    // create server renderer from real fs
    const bundlePath = resolve('../dist/server-bundle.js')
    renderer = createRenderer(fs.readFileSync(bundlePath, 'utf-8'))
} else {
    require('../build/setup-dev-server')(app, bundle => {
        renderer = createRenderer(bundle)
    })
}

function createRenderer(bundle) {
    return createBundleRenderer(bundle, {
        cache: require('lru-cache')({
            max: 1000,
            maxAge: 1000 * 60 * 15
        }),
        runInNewContext: false
    })
}

app.use('/dist', express.static(resolve('../dist')))
app.use('/static', express.static(resolve('../static')))

app.get('*', (req, res) => {
    var logger = require('./logger')(`REQ_ID: ${req.requestId}`, 'SERVER')

    if (!renderer) {
        return res.end('waiting for compilation... refresh in a moment.')
    }

    try {
        var s = Date.now()
        const context = { url: req.url, reqId: req.requestId, cookie: req.headers.cookie, logger }
        const renderStream = renderer.renderToStream(context)
        let firstChunk = true

        res.write(html.head)

        renderStream.on('data', chunk => {
            if (firstChunk) {
                if (context.initialState) {
                    res.write(
                        `<script>window.__INITIAL_STATE__=${
              serialize(context.initialState, { isJSON: true })
            }</script>`
                    )
                }
                firstChunk = false
            }
            res.write(chunk)
        })

        renderStream.on('end', () => {
            res.end(html.tail)
            logger.info(`whole request: ${Date.now() - s}ms`)
        })

        renderStream.on('error', e => {
            logger.error('renderStream error', e)
            logger.error(e.stack)
            res.end(e.msg)
        })
    } catch (e) {
        logger.error('catch error', e)
        return res.end(e.msg)
    }

})

const port = process.env.PORT || 9090
app.listen(port, () => {
    console.log(`server started at localhost:${port}`)
})