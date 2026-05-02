import { defineConfig,loadEnv } from 'vite'
// import { viteMockServe } from 'vite-plugin-mock'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
// https://vite.dev/config/
export default defineConfig(({command,mode})=>{
  let env  =loadEnv(mode,process.cwd())
  return{
  plugins: [vue(),
     createSvgIconsPlugin({
        // Specify the icon folder to be cached
        iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
        // Specify symbolId format
        symbolId: 'icon-[dir]-[name]',
      }),
      // viteMockServe({
      //   enable: command === 'serve',
      // }), 
  ],
  resolve: {
        alias: {
            "@": path.resolve("./src") // 相对路径别名配置，使用 @ 代替 src
        }
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "@/styles/variable.scss" as *;',
        },
        less: {
            javascriptEnabled: true
        }
      },
    },
server: {
    proxy: {
      [env.VITE_APP_BASE_API]:{
      // 匹配所有以 /api 开头的请求
      
        // 目标地址：对应 .env.development 中的 VITE_SERVE
        target: env.VITE_SERVE,
        // 允许跨域
        changeOrigin: true,
        // 重写路径：把 /api 替换为空（如果后端接口没有 /api 前缀）
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
}
})
