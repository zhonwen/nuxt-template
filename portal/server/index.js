const fs = require('fs')
const path = require('path')
const LRU = require('lru-cache')
const express = require('express')
const resolve = file => path.resolve(__dirname, file)
const { createBundleRenderer } = require('vue-server-renderer')

const isProd = process.env.NODE_ENV === 'production'
const useMicroCache = process.env.MICRO_CACHE !== 'false'
const serverInfo =
    `express/${require('express/package.json').version} ` +
    `vue-server-renderer/${require('vue-server-renderer/package.json').version}`
const IsOnlineVersion = process.env.IS_ONLINE_VERSION

const app = express()

//通过req的hearers来获取客户端ip
var getIp = function(req) {
    var ip = req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || req.connection.remoteAddres || req.socket.remoteAddress || '';
    if(ip.split(',').length>0){
        ip = ip.split(',')[0];
    }
    return ip;
}

var proxyTable = {
    '/pub': {
        target: process.env.MOMENTS_API_URL ? process.env.MOMENTS_API_URL : 'https://test.tianxiapai.com',
        changeOrigin: true
    }
}
var proxyMiddleware = require('http-proxy-middleware')
Object.keys(proxyTable).forEach(function(context) {
    var options = proxyTable[context]
    if (typeof options === 'string') {
        options = { target: options }
    }
    options.changeOrigin = true
    options.pathRewrite = function(path, req) {
        console.log('ippppp2:',getIp(req))
        req.headers["x-forwarded-for"]=getIp(req)
        console.log('[PROXY API]: ', path)        
        return path
    }

    app.use(proxyMiddleware(context, options))
})

function createRenderer(bundle, options) {
    return createBundleRenderer(bundle, Object.assign(options, {
        cache: LRU({
            max: 1000,
            maxAge: 1000 * 60 * 15
        }),
        basedir: resolve('./dist'),
        runInNewContext: false
    }))
}

let renderer
let readyPromise
const templatePath = resolve('./index.html')
if (isProd) {
    const template = fs.readFileSync(templatePath, 'utf-8')
    const bundle = require('../dist/vue-ssr-server-bundle.json')
    renderer = createRenderer(bundle, {
        template,
    })
} else {
    readyPromise = require('../build/setup-dev-server')(
        app,
        templatePath,
        (bundle, options) => {
            renderer = createRenderer(bundle, options)
        }
    )
}

const serve = (path, cache) => express.static(resolve(path), {
    maxAge: cache && isProd ? 1000 * 60 * 60 * 24 * 30 : 0
})

app.use('/dist', serve('../dist', true))
app.use('/public', serve('../public', true))



function render(req, res) {
    var scriptString = ""
    const s = Date.now()

    res.setHeader("Content-Type", "text/html")
    res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate")
    res.setHeader("Pragma", "no-cache")
    res.setHeader("Expires", "0")
    res.setHeader("Server", serverInfo)
        // 移动端跳转到h5
    var deviceAgent = req.headers["user-agent"].toLowerCase();
    var agentID = deviceAgent.match(/(iphone|ipod|ipad|android)/);
    if (agentID) {
        // 如果是微信浏览器 则跳转进h5首页
        if (deviceAgent.match(/MicroMessenger/i) == "micromessenger") {
            res.redirect('http://h5.huoqingqing.com/')
        }else{
            res.redirect('http://h5.huoqingqing.com')
        }
        
    } else {
        const handleError = err => {
            if (err.url) {
                res.redirect(err.url)
            } else if (err.code === 404) {
                res.status(404).send('404 | Page Not Found')
            } else {
                // Render Error Page or Redirect
                res.status(500).send('500 | Internal Server Error')
                console.error(`error during render : ${req.url}`)
                console.error(err.stack)
            }
        }

        const context = {
            title: '货清清', // default title
            url: req.url
        }
        renderer.renderToString(context, (err, html) => {
            if (err) {
                return handleError(err)
            }
            if (IsOnlineVersion == 'true') {
                scriptString += '<script>' +
                    'var _hmt = _hmt || [];' +
                    '(function() {' +
                    'var hm = document.createElement("script");' +
                    'hm.src = "https://hm.baidu.com/hm.js?9afab0c7a88b852b94fa174e75a3c66c";' +
                    'var s = document.getElementsByTagName("script")[0];' +
                    's.parentNode.insertBefore(hm, s);' +
                    '})();</script>'
            }
            html = html.replace(/<\/head>/, scriptString + '</head>');
            res.send(html)
            if (!isProd) {
                console.log(`whole request: ${Date.now() - s}ms`)
            }
        })
    }
}

app.get('*', isProd ? render : (req, res) => {
    console.log('ippppp1:',getIp(req))
    readyPromise.then(() => render(req, res))
})

const port = process.env.PORT || 9090
app.listen(port, () => {
    console.log(`server started at localhost:${port}`)
})