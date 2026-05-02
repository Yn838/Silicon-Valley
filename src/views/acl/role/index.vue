<template>
    <div>
        <el-card>
            <el-form class="form" :inline="true">
                <el-form-item label="职位搜索">
                    <el-input style="width: 200px;" v-model="keyword" placeholder="请您输入搜索职位关键字"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" size="default" :disabled="keyword ? false : true"
                        @click="search">搜索</el-button>
                    <el-button type="primary" size="default" @click="reset">重置</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card style="margin: 10px 0px;">
            <el-button type="primary" size="default" icon="Plus" @click="addRole">添加职位</el-button>
            <el-table border style="margin: 10px 0px;" :data="allRole">
                <el-table-column type="index" align="center" label="#"></el-table-column>
                <el-table-column label="ID" align=center prop="id"></el-table-column>
                <el-table-column label="职位名称" align=center prop="roleName" show-overflow-tooltip></el-table-column>
                <el-table-column label="创建时间" align=center prop="createTime" show-overflow-tooltip></el-table-column>
                <el-table-column label="更新时间" align=center prop="updateTime" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="280px" align=center>
                    <template #="{ row }">
                        <el-button type="primary" size="small" @click="setPermisstion(row)" icon="User">分配权限</el-button>
                        <el-button type="primary" size="small" @click="updateRole(row)" icon="Edit">编辑</el-button>
                        
                        <el-popconfirm :title="`您确定要删除${row.roleName}?`" width="260px" @confirm="handler(row.id)">
                            <template #reference>
                                <el-button type="danger" size="small" @click="" icon="Delete">删除</el-button>
                            </template>
                        </el-popconfirm>
                    </template>
                </el-table-column>
            </el-table>
            <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[3, 5, 7, 9]"
                :background="true" layout=" prev, pager, next, jumper,->,sizes,total " :total="total"
                @size-change="handleSizeChange" @current-change="getHasRole" />
        </el-card>
        <el-dialog v-model="dialogVisite" :title="RoleParams.id ? '更新职位' : '添加职位'">
            <el-form :model="RoleParams" :rules="rules" ref="form">
                <el-form-item label="职位名称" prop="roleName">
                    <el-input placeholder="请你输入职位的名称" v-model="RoleParams.roleName"></el-input>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button type="primary" size="default" @click="dialogVisite = false">取消</el-button>
                <el-button type="primary" size="default" @click="save">确定</el-button>

            </template>
        </el-dialog>
        <el-drawer v-model="drawer" >
            <template #header>
                <h4>分配菜单与按钮的权限</h4>
            </template>
            <template #default>
                <div>
                    <el-tree ref="tree" style="max-width: 600px" :data="menuArr" show-checkbox node-key="id"
                        default-expand-all :default-checked-keys="selectArr" :props="defaultProps" />
                </div>
            </template>
            <template #footer>
                <div style="flex: auto">
                    <el-button @click="drawer = false">取消</el-button>
                    <el-button type="primary" @click="confirmClick">确定</el-button>
                </div>
            </template>
        </el-drawer>
    </div>
</template>

<script setup lang="ts">
import { reqAddOrUpdateRole,reqRemoveRole, reqAllMenuList, reqAllRoleList, reqSetPermission } from '@/api/acl/role';
import type { MenuList, MenuResponseData, Records, RoleResponseData } from '@/api/acl/role/type';
import type { RoleData } from '@/api/acl/role/type';
import useLayOutSettingStore from '@/store/setting';
import { ElMessage } from 'element-plus';
import { nextTick, onMounted, reactive, ref } from 'vue';
onMounted(() => {
    getHasRole()
})

const defaultProps = {
    children: 'children',
    label: 'name',
}
let drawer = ref<boolean>(false)
let RoleParams = reactive<RoleData>({
    roleName: ''
})
let dialogVisite = ref<boolean>(false)
let setting = useLayOutSettingStore()
let keyword = ref<string>('')
let pageNo = ref<number>(1)
let pageSize = ref<number>(3)
let allRole = ref<Records>([])
let total = ref<number>(0)
let form = ref<any>()
let menuArr = ref<MenuList>([])
let selectArr = ref<number[]>([])
let tree = ref<any>()
const getHasRole = async (page = 1) => {
    pageNo.value = page
    let result: RoleResponseData = await reqAllRoleList(pageNo.value, pageSize.value, keyword.value)
    if (result.code == 200) {
        total.value = result.data.total
        allRole.value = result.data.records
    }

}
const handleSizeChange = () => {
    getHasRole()
}
const search = () => {
    getHasRole()
    keyword.value = ''
}
const reset = () => {
    setting.refsh = !setting.refsh
}
const addRole = () => {
    dialogVisite.value = true
    Object.assign(RoleParams, {
        roleName: '',
        id: 0
    })
    nextTick(() => {
        form.value.clearValidate('roleName')
    })
}
const updateRole = (row: RoleData) => {
    dialogVisite.value = true
    Object.assign(RoleParams, row)
    nextTick(() => {
        form.value.clearValidate('roleName')
    })
}
const validatorRoleName = (rule: any, value: any, callBack: any) => {
    if (value.trim().length >= 2) {
        callBack()
    } else {
        callBack(new Error('职位至少俩位'))
    }
}
const rules = {
    roleName: [
        { required: true, trigger: 'blur', validator: validatorRoleName }
    ]
}
const save = async () => {
    await form.value.validate()
    let result: any = await reqAddOrUpdateRole(RoleParams)
    if (result.code == 200) {
        ElMessage.success(RoleParams.id ? '更新成功' : '添加成功')
    } else {
        ElMessage.error(RoleParams.id ? '更新失败' : '添加失败')
    }
    dialogVisite.value = false
    getHasRole(RoleParams.id ? pageNo.value : 1)
}
// 递归筛选勾选的权限ID（动态判断最底层节点，不写死 level=4）
const filterSelectArr = (allData: any, initArr: any) => {
    allData.forEach((item: any) => {
        // ✅ 动态判断：没有 children 就是最底层节点 + 勾选
        if (item.select && (!item.children || item.children.length === 0)) {
            initArr.push(item.id)
        }
        // 递归子节点
        if (item.children && item.children.length > 0) {
            filterSelectArr(item.children, initArr)
        }
    })
    return initArr
}

const setPermisstion = async (row: RoleData) => {
    drawer.value = true
    Object.assign(RoleParams, row)

    let result: MenuResponseData = await reqAllMenuList(RoleParams.id as number)

    if (result.code == 200) {
        menuArr.value = result.data

        // ✅ 修复：递归收集所有已选中的节点 ID
        const getCheckedIds = (list: any[]) => {
            let ids: number[] = []
            list.forEach(item => {
                if (item.select) ids.push(item.id)
                if (item.children) ids.push(...getCheckedIds(item.children))
            })
            return ids
        }

        // ✅ 直接赋值给树的勾选数组
        selectArr.value = getCheckedIds(result.data)
    }
}
const confirmClick = async () => {
    const roleId = RoleParams.id as number
    // 获取勾选 + 半选节点
    let arr = tree.value.getCheckedKeys()
    let arr1 = tree.value.getHalfCheckedKeys()
    let permissionId = arr.concat(arr1)

    // ✅ 关键修复：如果是空数组，手动传 [0] 告诉后端“清空权限”
    if (permissionId.length === 0) {
        permissionId = [0]
    }

    // 发送请求
    let result = await reqSetPermission(roleId, permissionId)
    if (result.code == 200) {
        drawer.value = false
        ElMessage.success('分配权限成功')
        window.location.reload()
    } else {
        ElMessage.error('分配权限失败')
    }
}
const handler=async(id:number)=>{
    let result:any=await reqRemoveRole(id)
    if(result.code==200){
    ElMessage.success('删除成功')
    getHasRole(allRole.value.length>1?pageNo.value:pageNo.value-1)
    }
}
</script>

<style scoped>
.form {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 50px;
}
</style>