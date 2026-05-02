export const constantRoute = [
    {
        path: '/login',
        component: () => import('@/views/login/index.vue'),
        name: 'login',
        meta: {
            title: '登入',
            hidden: true,
            icon: 'Promotion'
        }
    },
    {
        path: '/',
        component: () => import('@/layout/index.vue'),
        name: 'layout',
        meta: {
            title: '',
            hidden: false,
            icon: ''
        },
        redirect: '/home',
        children: [
            {
                path: '/home',
                component: () => import('@/views/home/index.vue'),
                meta: {
                    title: '首页',
                    hidden: false,
                    icon: 'HomeFilled'
                }
            },
        ]
    },
    {
        path: '/404',
        component: () => import('@/views/404/index.vue'),
        name: '404',
        meta: {
            title: '404',
            hidden: true
        }
    },
    {
        path: '/screen',
        component: () => import('@/views/screen/index.vue'),
        name: 'Screen',
        meta: {
            hidden: false,
            title: '数据大屏',
            icon: 'Platform'
        }
    },

]
export const asyncRoute = [
    {
        path: '/acl',
        component: () => import('@/layout/index.vue'),
        name: 'Acl',
        meta: {
            title: '权限管理',
            hidden: false,
            icon: 'Lock'
        },
        redirect: '/acl/user',
        children: [
            {
                path: '/acl/user',
                component: () => import('@/views/acl/user/index.vue'),
                name: 'User', // 建议修改为唯一名称，如 User
                meta: {
                    title: '用户管理',
                    hidden: false,
                    icon: 'User' // 修正了语法错误：icon{ → icon:
                }
            },
            {
                path: '/acl/role',
                component: () => import('@/views/acl/role/index.vue'),
                name: 'Role', // 建议修改为唯一名称，如 User
                meta: {
                    title: '角色管理',
                    hidden: false,
                    icon: 'UserFilled' // 修正了语法错误：icon{ → icon:
                }
            },
            {
                path: '/acl/permission',
                component: () => import('@/views/acl/permission/index.vue'),
                name: 'Permission', // 建议修改为唯一名称，如 User
                meta: {
                    title: '菜单管理',
                    hidden: false,
                    icon: 'Monitor' // 修正了语法错误：icon{ → icon:
                }
            }
        ]
    }
    ,
    {
        path: '/product',
        component: () => import('@/layout/index.vue'),
        name: 'Product',
        meta: {
            title: '商品管理',
            icon: 'Goods',
            hidden: false
        },
        redirect: '/product/tradermark',
        children: [
            {
                path: '/product/tradermark',
                component: () => import('@/views/product/tradermark/index.vue'),
                name: 'Tradermark',
                meta: {
                    title: '品牌管理',
                    icon: 'ShoppingCartFull',
                    hidden: false // 建议补充，保持配置一致性
                }
            },
            {
                path: '/product/attr',
                component: () => import('@/views/product/attr/index.vue'),
                name: 'Trademark',
                meta: {
                    title: '属性管理',
                    icon: 'ChromeFilled',
                    hidden: false // 建议补充，保持配置一致性
                }
            },
            {
                path: '/product/sku',
                component: () => import('@/views/product/sku/index.vue'),
                name: 'Sku',
                meta: {
                    title: 'SKU管理',
                    icon: 'Calendar',
                    hidden: false // 建议补充，保持配置一致性
                }
            },
            {
                path: '/product/spu',
                component: () => import('@/views/product/spu/index.vue'),
                name: 'Spu',
                meta: {
                    title: 'SPU管理',
                    icon: 'Mug',
                    hidden: false // 建议补充，保持配置一致性
                }
            },

        ]
    }
]
export const anyRoute = [
    {
        path: '/pathMatch(.*)*',
        redirect: '/404',
        name: 'any',
        meta: {
            title: '任意路由',
            hidden: true
        }
    }
]