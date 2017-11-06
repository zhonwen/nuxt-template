var cookieParser = require('cookie-parser')
var moment = require('moment')
var ObjectID = require("bson-objectid")

// json server
var jsonServer = require('json-server')
var server = jsonServer.create()
var middlewares = jsonServer.defaults()

// fake libs
var faker = require('faker')
var chance = require('chance').Chance()

server.use(middlewares)
server.use(cookieParser())

server.use(function(req, res, next) {
    console.log('X-Fetch-By', req.headers['x-fetch-by'], 'cookie', req.headers.cookie)
    switch (req.method) {
        case 'PATCH':
        case 'PUT':
            req.body.updated_at = moment().format()
            break;
        case 'POST':
            req.body.id = ObjectID().toString()
            req.body.created_at = moment().format()
            req.body.updated_at = moment().format()
            break;
    }
    next()
})

//模拟测试数据
server.post('/pub/weixin/wxUserValidation', function(req, res) {
    // console.log(req);
    res.json({ "code": 0, "returnData": { "cert_type": "", "upd_user_name": null, "cert_no": "", "subscribe": 1, "crt_user_name": "nunu", "mobile": "", "Customer_no": "10000007", "audit_status": 1, "type": 9, "audit_time": null, "User_name": "nunu", "Customer_name": "nunu", "User_Id": 366, "enterprise_name": "", "email": "", "headimgUrl": "http://wx.qlogo.cn/mmopen/eafe2meR6FBYxx1cyQM9RWTTbgu4pvpKzeqmV4briapBC1DWX6ZeibsTXK6a2qYX3lhm01mdrf6koCPTgWWYgS8FibIlc7LOp3e/0" }, "errorMessage": null, "description": null });
})

server.listen(3000, function() {
    console.log('JSON Server is running')
})