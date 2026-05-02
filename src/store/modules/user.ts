import { defineStore } from 'pinia'
import { reqLogin, reqUserInfo, reqLogout } from '@/api/user'
import type { UserState } from './type/type'
import type { loginFormData,loginResponseData,userInfoResponseData } from "@/api/user/type";
import { GET_TOKEN, REMOVE_TOKEN, SET_TOKEN } from '@/utils/token'
import { constantRoute,asyncRoute,anyRoute } from '@/router/routes'
import router from '@/router';
//@ts-ignore
import cloneDeep from 'lodash/cloneDeep'

function filterAsyncRoute(asyncRoute:any,routes:any){
    return asyncRoute.filter((item:any)=>{
        if(routes.includes(item.name)){
            if(item.children&&item.children.length>0){
                item.children=filterAsyncRoute(item.children,routes)
            }
            return true
        }
    })

}
const useUserStore = defineStore('User', {
    state: (): UserState => {
        return {
            token: GET_TOKEN(),
            menuRoutes: constantRoute,
            username: '',
            avatar: '',
            isAsyncRouteLoaded: false, // 👈 只加这一行
            button:[]
        }
    },
    actions: {
        async userLogin(data: loginFormData) {
            const result: loginResponseData = await reqLogin(data)
            if (result.code == 200) {
                this.token = (result.data as string)
                SET_TOKEN((result.data as string))
                return 'ok'
            } else {
                return Promise.reject(new Error(result.data))
            }
        },
        async userInfo() {
            let result:userInfoResponseData = await reqUserInfo()
            if (result.code == 200) {
                this.username = result.data.name
                this.avatar = result.data.avatar
                let userAsyncRoute= filterAsyncRoute(cloneDeep(asyncRoute),result.data.routes)
                this.menuRoutes=[...constantRoute,...userAsyncRoute,...anyRoute]
                this.button=result.data.buttons
                let allRoute=[...userAsyncRoute,...anyRoute]
                allRoute.forEach((route:any)=>{
                    router.addRoute(route)
                })

                this.isAsyncRouteLoaded = true // 👈 加这一行

                return 'ok'
            } else {
                return Promise.reject(new Error(result.message))
            }
        },
        async userLogout() {
            const result = await reqLogout()
            if (result.code == 200) {
                this.token = ''
                this.username = ''
                this.avatar = ''
                this.isAsyncRouteLoaded = false // 👈 加这一行
                REMOVE_TOKEN()
                return 'ok'
            }else{
                return Promise.reject(new Error(result.message))
            }
        }
    },
    getters: {

    }
})

export { useUserStore }