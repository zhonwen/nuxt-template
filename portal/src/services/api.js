require('es6-promise').polyfill()
import fetch from 'isomorphic-fetch'

import { state } from 'vuex'

const inBrowser = typeof window !== 'undefined'

export var Headers = {
    'Content-Type': 'application/json'
}

var logger = require('../logger')('API')

function _invokeRequest(method, api, params, start) {

    var originApi = api

    Headers['X-Fetch-By'] = inBrowser ? 'client' : 'server'

    var parts = api.split('?')
    var segments = parts[0].split('/')
    for (var i = 0; i < segments.length; ++i) {
        var segment = segments[i]
        if (segment.indexOf(':') === 0) {
            var paramName = segment.split(':')[1]
            if (params) {
                if (params[paramName]) {
                    segments[i] = params[paramName]
                } else {
                    throw new Error(`${paramName} is not found in ${params}`)
                }
            }
        }
    }
    api = segments.join('/') + (parts[1] ? ('?' + parts[1]) : '')

    // Headers['Authorization'] = `Bearer temp`
    // var baseURL = 'http://cowshed-portal.opdev.qiniu.io'
    var baseURL = 'http://localhost:9090'
    if (process && process.env && process.env.API) {
        baseURL = process.env.API
    }
    api = inBrowser ? api : baseURL + api

    var fetchPromise
    if (method === 'GET') {
        var query = params ? Object.keys(params)
            .filter(k => (params[k] !== null && params[k] !== undefined && params[k] !== ''))
            .map(k => k + '=' + encodeURIComponent(params[k]))
            .join('&') : ''
        if (query) {
            api = api.indexOf('?') === -1 ? api + '?' + query : api + query
        }
        fetchPromise = fetch(api, { method, credentials: 'include', headers: Headers })
    } else {
        let body = JSON.stringify(params)
        fetchPromise = fetch(api, { method, credentials: 'include', body, headers: Headers })
    }

    return fetchPromise
}

function _invokeResponse(response, resolve, reject) {

}

/**
 * Fetch 用于调用 http 请求
 *
 * @param {any} method GET,POST,PUT,PATCH,DELETE 等
 * @param {any} api API 调用地址
 * @param {any} params API 参数
 * @returns Promise<response>
 */
function Fetch(method, api, params) {
    return new Promise((resolve, reject) => {
        var start = new Date()
        _invokeRequest(method, api, params, start).then((response) => {
            // let invokeMethod = response.status < 400 ? resolve : 0
            response.json().then((data) => {
                // 此处可加入全局的处理逻辑
                if (response.status == 200) {
                    switch (data.code) {
                        case 0: //成功
                            resolve(data.returnData)
                            break;
                        case -1: //业务异常
                            reject(data)
                            console.log('业务异常')
                            break;
                        case 100: //无效请求
                            console.log('无效请求')
                            break;
                        case 101: //参数验证错误
                            console.log('参数验证错误')
                            break;
                        case 200: //数据库错误
                            console.log('数据库错误')
                            break;
                        case 999: //未分类错误
                            console.log('未分类错误')
                            break;
                        case 700: //认证错误，用户未登录
                            console.log('认证错误，用户未登录')
                            break;
                    }

                } else {
                    console.log('网络请求错误：status_' + response.status)
                }
            }, (err) => {
                console.log('json parsing failed', err)
            })
        })
    })
}

export default Fetch