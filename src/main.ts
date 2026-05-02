import { createApp } from 'vue'
import App from './App.vue'
import './styles/index.scss'
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css'
//@ts-ignore忽略当前文件ts类型的检测否则有红色提示(打包会失败)
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
// @ts-expect-error Virtual module for SVG icon registration
import 'virtual:svg-icons-register'
import gloablComponent from './components/index';
import axios from 'axios'
import router from './router';
import pinia from './store';
import './permission'
import 'element-plus/theme-chalk/dark/css-vars.css'
import { isHasButton } from './directive/has';
axios.post('/api/user/login', {
  username: 'admin',
  password: '1121111'
})

const app =createApp(App)
app.use(ElementPlus, {
    locale: zhCn
})
isHasButton(app)
app.use(pinia)
app.use(gloablComponent)
app.use(router)
app.mount('#app')

