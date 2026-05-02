import router from '@/router'
import nprogress from 'nprogress'
import "nprogress/nprogress.css"
import setting from './setting'
import { useUserStore } from './store/modules/user'
import pinia from './store'

nprogress.configure({ showSpinner: false })

router.beforeEach(async (to: any, from: any, next: any) => {
    document.title = `${setting.title}-${to.meta.title}`
    let userStore = useUserStore(pinia)
    nprogress.start()
    let token = userStore.token

    if (token) {
        if (to.path == '/login') {
            next('/')
        } else {
            // 👀 关键：路由加载过就不再加载
            if (userStore.isAsyncRouteLoaded) {
                next()
            } else {
                try {
                    await userStore.userInfo()
                    next({ ...to, replace: true })
                } catch (error) {
                    await userStore.userLogout()
                    next({ path: '/login', query: { redirect: to.path } })
                }
            }
        }
    } else {
        if (to.path == '/login') {
            next()
        } else {
            next('/login')
        }
    }
})

router.afterEach(() => {
    nprogress.done()
})