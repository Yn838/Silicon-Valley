import { useUserStore } from "@/store/modules/user"

// 按钮权限自定义指令 v-has
export const isHasButton = (app: any) => {
  app.directive('has', {
    async mounted(el: any, binding: any) {
      // 获取 store（必须写在指令内部）
      const userStore = useUserStore()
      
      // 关键：等待用户信息加载完成
      if (!userStore.username) {
        await userStore.userInfo()
      }

      // 权限判断：没有权限 → 删除按钮
      if (!userStore.button.includes(binding.value)) {
        el.parentNode?.removeChild(el)
      }
    }
  })
}