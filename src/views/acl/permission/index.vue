<template>
  <div>
    <el-table style="width: 100%; margin-bottom: 20px" row-key="id" border :data="PermisstionArr">
      <el-table-column label="名称" prop="name" />
      <el-table-column label="权限值" prop="code" />
      <el-table-column label="修改时间" prop="updateTime" />
      <el-table-column label="操作" width="270">
        <template #="{ row }">
          <el-button @click="addPermisstion(row)" type="primary" size="small" :disabled="row.level == 4 ? true : false">{{
            row.level == 3 ? "添加功能" :"添加菜单" }}</el-button>
          <el-button @click="updatePermisstion(row)" type="primary" size="small"
            :disabled="row.level == 1 ? true : false">编辑</el-button>

          <el-popconfirm :title="`你确定要删除${row.name}?`" @confirm="deleteMenu(row)" width="300px">
            <template #reference>
              <el-button type="danger" size="small" :disabled="row.level == 1 ? true : false"
                >删除</el-button>
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog v-model="dialogVisible" :title="menuData.id ? '更新菜单' : '添加菜单'" width="600">
      <el-form>
        <el-form-item label="名称">
          <el-input v-model="menuData.name" placeholder="请你输入菜单名称"></el-input>
        </el-form-item>
        <el-form-item label="名称">
          <el-input v-model="menuData.code" placeholder="请你输入权限数值"></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="save">
            确定
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { reqAddOrUpdateMenu, reqAllPermisstion, reqRemoveMenu } from '@/api/acl/menu';
import type { MenuParams, Permisstion, PermisstionList, PermisstionResponseData } from '@/api/acl/menu/type';
import { ElMessage } from 'element-plus';
import { onMounted, reactive, ref } from 'vue';
let dialogVisible = ref<boolean>(false)
let PermisstionArr = ref<PermisstionList>([])
let menuData = reactive<MenuParams>({
  code: '', // 权限数值
  level: 0, // 几级菜单（0/1/2...）
  name: '', // 菜单的名字
  pid: 0 // 父级菜单的ID
})
const getHasPermisstion = async () => {
  let result: PermisstionResponseData = await reqAllPermisstion()
  if (result.code == 200) {
    PermisstionArr.value = result.data
  }
}
onMounted(() => {
  getHasPermisstion()
})
const addPermisstion = (row: Permisstion) => {
  Object.assign(menuData, {
    id: 0,
    code: '', // 权限数值
    level: 0, // 几级菜单（0/1/2...）
    name: '', // 菜单的名字
    pid: 0 // 父级菜单的ID
  })
  dialogVisible.value = true
  menuData.level = row.level + 1
  menuData.pid = (row.id as number)
}
const updatePermisstion = (row: Permisstion) => {
  dialogVisible.value = true
  Object.assign(menuData, row)
}
const save = async () => {
  let result: any = await reqAddOrUpdateMenu(menuData)
  if (result.code == 200) {
    dialogVisible.value = false
    ElMessage.success(menuData.id ? '更新成功' : '添加成功')
    getHasPermisstion()
  }
}
const deleteMenu = async (row: Permisstion) => {
  let result: any = await reqRemoveMenu(row.id as number)
  if (result.code == 200) {
    ElMessage.success('删除成功')
    getHasPermisstion()
  }
}
</script>

<style scoped></style>