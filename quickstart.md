# Environment

* git
* node

# Related Technologies
* git 代码管理，依赖包管理
* node 服务启动，server site render
* vue 前端js框架
* vuex 状态管理器
* webpack 前端资源模块化管理和打包工具
* gulp 文件加载器
* less 动态样式语言

# Related Concept
* json server
* server side render

# LogServer
* sentry


# Simple Project Quick Start

快速构建一个全局页面用户登录显示功能，触发点击事件并更新user
页面事件流程：

1. serversite render state->

2. browser->

3. js render dom(非服务预加载的部分)->

4. client event->

5. app.js method(dispatch action)->

6. action 调用http服务获取数据后commit到mutation（并非所有数据需要提交到mutation）->

7. mutation 进行数据处理并修改state->

8. vuex state 进行dom render->

* event finished


## mock服务端登录接口
### 1. 在mock下的server.js添加一个post模拟测试数据
增加的服务添加在server.listen的前面

    server.post('/pub/weixin/wxUserValidation', function(req, res) {
    // console.log(req);
    res.json({ "code": 0, "returnData": { "cert_type": "", "upd_user_name": null, "cert_no": "", "subscribe": 1, "crt_user_name": "nunu", "mobile": "", "Customer_no": "10000007", "audit_status": 1, "type": 9, "audit_time": null, "User_name": "nunu", "Customer_name": "nunu", "User_Id": 366, "enterprise_name": "", "email": "", "headimgUrl": "http://wx.qlogo.cn/mmopen/eafe2meR6FBYxx1cyQM9RWTTbgu4pvpKzeqmV4briapBC1DWX6ZeibsTXK6a2qYX3lhm01mdrf6koCPTgWWYgS8FibIlc7LOp3e/0" }, "errorMessage": null, "description": null });
    })
### 2. 启动mock服务端
在mock目录下npm run dev  启动服务

访问http://localhost:[端口]/pub/weixin/wxUserValidation，即可查看到mock数据

## 在protal端构建一个全局的用户登录功能，通过一个click事件更新userName

        src
        ├── app // 应用 UI 逻辑部分
        │   ├── user // 子模块 (页面)
        │   │   └── ...
        │   ├── app.html // 全局模板页
        │   ├── app.js // UI 全局逻辑
        │   └── index.js // 模块定义
        ├── models // 数据模型
        │   └── user.js //用户模块
        ├── services // 应用服务
        │   ├── api.js
        │   └── user.js //userservice获取用户登录信息数据
        ├── store // 状态管理
        │   ├── user
        │   │   └── ...
        │   ├── actions.js
        │   ├── getters.js
        │   ├── mutations.js
        │   └── index.js
        ├── client-entry.js // 客户端应用入口
        ├── server-entry.js // 服务端应用入口
        ├── event-bus.js // 事件总线，用于应用组件之间互相发布和订阅事件
        ├── router.js // 路由解析器（各模块的路由层级关系在内部独立维护，通过解析器注册）
        ├── logger.js
        └── index.js

### 1.在models目录下添加user.js文件，定义用户的数据模型
    export default {
    "cert_type": "",
    "upd_user_name": null,
    "cert_no": "",
    "subscribe": null,
    "crt_user_name": "",
    "mobile": "",
    "Customer_no": "",
    "audit_status": null,
    "type": null,
    "audit_time": null,
    "User_name": "",
    "Customer_name": "",
    "User_Id": null,
    "enterprise_name": "",
    "email": "",
    "headimgUrl": ""
    }
### 2.在store目录下的全局index.js中的state添加currentUser绑定user model
加入部分


    import user from './user'  //引入文件
    const state = {  //在全局state下 //在全局state添加一个user
        currentUser:models.user
    }
完整代码

      import Vue from 'vue' //引入vue
      import Vuex from 'vuex' //引入vuex

      import getters from './getters'
      import actions from './actions'
      import mutations from './mutations'

      import models from '../models'
      //添加一个currentUser到全局state
      const state = {
          currentUser: models.user
      }
      //测试数据进行赋值
      state.currentUser.User_name = 'test';
      Vue.use(Vuex)

      export default new Vuex.Store({
          modules: { //模块变量
              // home,
              // user
          },
          state, //全局变量
          actions, //全局变量
          getters, //全局变量
          mutations //全局变量
      })



### 3.在app.html中添加头部header（view每个模板只能是单根的），绑定用户名和changeUser方法

    <div style="width:100%;height:2rem;text-align:center;color:#000;line-height:2rem;border-bottom:solid 1px #eee;">
                测试header &nbsp;&nbsp;{{user}} <button style="float:right;" v-on:click='changeUser()'>click</button>
    </div>

### 3.在app.js中添加获取store数据

在app.js中进行页面数据绑定和click事件绑定，页面user默认会首次加载在store中定义的“test”，当用户点击button按钮时，调用定义的事件changeUser会向LOAD_USER这个action分发一个事件

    // vuex
    import { mapState, mapGetters } from 'vuex'
    import { actionTypes } from '../store/actions' //
    import store from '../store' //默认获取store下的index.js

    export default {
        template: require('./app.html'),
        data() {
            return {
                transitionName: 'slide-left'
            }
        },
        components: { },//指定组件
        computed: mapState({
            user: state => state.currentUser.User_name //将currentUser.User_name属性赋值到app下的user变量上
        }),
        methods: {
            preFetch(store) {
                return store.dispatch(actionTypes.INIT_MODULE)
            },
            changeUser(user) { //定义页面click事件
                store.dispatch(actionTypes.LOAD_USER) //向action分发一个操作
            }
        },
        watch: {
          //监控变量变化并进行操作（默认vue进行数据状态更改不会通知程序，需要自定义一个watch去监控变量的变化，在变量发生变化时可以进行一些自定义的数据操作）
        }
    }

### 4.在services目录下的user.js中添加一个loadUser的http请求


    import Fetch from './mock'
    export default {
        loadUsers() {
            return Fetch('GET', `/api/users`).then((response) => {
                return response.data
            })
        },
        loadCurrentUser() { //加载当前用户
            return Fetch('POST', `/api/pub/weixin/wxUserValidation`).then((response) => {
                return response.data.returnData
            })
        }
    }


### 5.在store目录下的actions中添加一个LOAD_USER

定义一个actionTypes用于状态管理

    export const actionTypes = {
        LOAD_USER: 'LOAD_USER',//添加一个LOAD_USER的action
        INIT_MODULE: 'INIT_MODULE' //初始数据状态
    }

    import { mutationTypes } from './mutations'

    import userService from '../services/user' //加载userService用于加载user的数据

    export const initModule = ({ commit, state, dispatch }) => {
        return Promise.all([])
    }

    export const loadUser = ({ commit, state, dispatch }) => {
        return userService.loadCurrentUser().then(user => {
            commit(mutationTypes.SET_USER, user)
        })//调用api接口去获取数据，将数据推送到mutation，变更vue的数据状态
    }

    export default {
        [actionTypes.INIT_MODULE]: initModule,
        [actionTypes.LOAD_USER]: loadUser
    }

### 6.在store目录下的mutations中添加一个SET_USER的数据变更处理

定义一个SET_USER的数据变更处理方法，将action提交过来的数据进行数据变更处理，更改state后进行dom render动作

    export const mutationTypes = {
        SET_USER: 'SET_USER' //定义一个 SET_USER处理
    }
    export const mutations = {
        [mutationTypes.SET_USER](state, user) { //state:全局state,user：action推送的进行变更的数据
            state.currentUser = user
        }
    }

    export default mutations

### 7.运行portal
进入到portal目录 npm run dev ,启动服务

# Other
* event bus 单例模式
* action支持服务端prerender需要实现prefetch方法

      preFetch(store) {
          return store.dispatch(actionTypes.INIT_MODULE)
      }

* Promise.all([])确保所有的调用完成
* store.replacestate 根据state可以还原页面
