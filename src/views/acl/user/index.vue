<template>
    <div>
        <el-card>
            <el-form :inline="true" class="form" style="height: 80px;">
                <el-form-item label="用户名">
                    <el-input v-model="keywords" placeholder="请输入搜索用户名"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button :disabled="keywords?false:true" type="primary" size="default" @click="search">搜索</el-button>
                    <el-button type="primary" size="default" @click="reset">重置</el-button>
                </el-form-item>
            </el-form>
        </el-card>
        <el-card style="margin: 10px 0px;">
            <el-button type="primary" size="default" @click="addUser">添加用户</el-button>


            <el-dialog v-model="dialogVisible" title="提示" width="500" >
                <span>你确定要删除吗</span>
                <template #footer>
                    <div class="dialog-footer">
                        <el-button @click="dialogVisible = false">取消</el-button>
                        <el-button type="primary" @click="deleteSelectUser">
                            确定
                        </el-button>
                    </div>
                </template>
            </el-dialog>
                    <el-button type="primary" size="default"  style="margin-left: 10px;"
                        @click="dialogVisible = true" :disabled="selectIdArr.length ? false : true" >批量删除</el-button>
            <el-table @selection-change="selectChange" style="margin: 10px 0px;" :data="userArr" border>
                <el-table-column type="selection" align="center"></el-table-column>
                <el-table-column type="index" label="#" align="center" :index="pageNo"></el-table-column>
                <el-table-column prop="id" label="ID" align="center"></el-table-column>
                <el-table-column prop="username" label="用户名字" show-overflow-tooltip align="center"></el-table-column>
                <el-table-column prop="name" label="用户名称" align="center"></el-table-column>
                <el-table-column prop="roleName" label="用户职位" align="center" show-overflow-tooltip></el-table-column>
                <el-table-column prop="createTime" label="创建时间" show-overflow-tooltip align="center"></el-table-column>
                <el-table-column prop="updateTime" label="更新时间" align="center" show-overflow-tooltip></el-table-column>
                <el-table-column label="操作" width="260px" align="center">
                    <template #="{ row }">
                        <el-button type="primary" size="small" @click="setRole(row)">分类角色</el-button>
                        <el-button type="info" size="small" @click="updateUser(row)">编辑</el-button>

                        <el-popconfirm @confirm="deleteUser(row.id)" width="260px" :title="`你确定要删除${row.username}?`">
                            <template #reference>
                                <el-button type="danger" size="small" @click="">删除</el-button>
                            </template>
                        </el-popconfirm>
                    </template>
                </el-table-column>
            </el-table>
            <div class="demo-pagination-block">

                <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[1, 5, 7, 9, 11]"
                    :background="true" layout=" prev, pager, next, jumper,->,sizes, total" :total="total"
                    @size-change="handler" @current-change="getHasUser" />
            </div>

        </el-card>
        <el-drawer v-model="drawer">
            <template #header>
                <h4>{{ userParamms.id ? '修改用户' : '添加用户' }}</h4>
            </template>
            <template #default>
                <div>
                    <el-form ref="formRef" :model="userParamms" :rules="rules">
                        <el-form-item label="用户姓名" prop="username">
                            <el-input v-model="userParamms.username" placeholder="请您输入用户的名称"></el-input>
                        </el-form-item>
                        <el-form-item label="用户昵称" prop="name">
                            <el-input v-model="userParamms.name" placeholder="请您输入用户的昵称"></el-input>
                        </el-form-item>
                        <el-form-item label="用户密码" v-if="!userParamms.id" prop="password">
                            <el-input v-model="userParamms.password" placeholder="请您输入用户的密码"></el-input>
                        </el-form-item>
                    </el-form>
                </div>
            </template>
            <template #footer>
                <div style="flex: auto">
                    <el-button @click="cancelClick">取消</el-button>
                    <el-button type="primary" @click="save">确定</el-button>
                </div>
            </template>
        </el-drawer>
        <el-drawer v-model="drawer1">
            <template #header>
                <h4>分配角色用户</h4>
            </template>
            <template #default>
                <el-form>
                    <el-form-item label="用户姓名">
                        <el-input :disabled="true" v-model="userParamms.username"></el-input>
                    </el-form-item>
                    <el-form-item label="职位列表">
                        <el-checkbox @change="handleCheckAllChange" :indeterminate="isIndeterminate" v-model="checkAll">
                            全选
                        </el-checkbox>
                        <el-checkbox-group @change="handleCheckedCitiesChange" v-model="userRole">
                            <el-checkbox v-for="(role, index) in allRole" :key="index" :label="role">
                                {{ role.roleName }}
                            </el-checkbox>
                        </el-checkbox-group>
                    </el-form-item>
                </el-form>
            </template>
            <template #footer>
                <div style="flex: auto">
                    <el-button @click="drawer1 = false">取消</el-button>
                    <el-button type="primary" @click="confirmClick">确定</el-button>
                </div>
            </template>
        </el-drawer>
    </div>
</template>

<script setup lang="ts">
import { batchDeleteUser, removeUser, reqAddOrUpdateUser, reqAllRole, reqSetUserRole, reqUserInfo } from '@/api/acl/user';
import type { AllRole, AllRoleResponseData, Records, SetRoleData, User, UserResponseData } from '@/api/acl/user/type';
import useLayOutSettingStore from '@/store/setting';
import { ElMessage } from 'element-plus';
import { nextTick, onMounted, reactive, ref } from 'vue';
let pageNo = ref<number>(1)
let pageSize = ref<number>(5)
let total = ref<number>(0)
let userArr = ref<Records>([])
let drawer = ref<boolean>(false)
let drawer1 = ref<boolean>(false)
let dialogVisible = ref<boolean>(false)
let userParamms = reactive<User>({
    username: '',
    name: '',
    password: ''
})
let isIndeterminate = ref<boolean>(true)
let formRef = ref<any>()
onMounted(() => {
    getHasUser()
})
let allRole = ref<AllRole>([])
let userRole = ref<AllRole>([])
let checkAll = ref<boolean>(false)
let selectIdArr = ref<User[]>([])
let keywords=ref<string>('')
let settingStore=useLayOutSettingStore()
const getHasUser = async (page = 1) => {
    pageNo.value = page
    let result: UserResponseData = await reqUserInfo(pageNo.value, pageSize.value,keywords.value)
    if (result.code == 200) {
        total.value = result.data.total
        userArr.value = result.data.records
    }
}
const handler = () => {
    getHasUser()
}
const addUser = () => {
    drawer.value = true
    Object.assign(userParamms, {
        id: 0,
        username: '',
        name: '',
        password: ''
    })
    nextTick(() => {
        formRef.value.clearValidate('username')
        formRef.value.clearValidate('name')
        formRef.value.clearValidate('password')
    })
}
const updateUser = (row: User) => {
    drawer.value = true
    Object.assign(userParamms, row)
    nextTick(() => {
        formRef.value.clearValidate('username')
        formRef.value.clearValidate('name')
    })
}
const save = async () => {
    await formRef.value.validate()
    let result = await reqAddOrUpdateUser(userParamms)
    if (result.code == 200) {
        drawer.value = false
        ElMessage.success(userParamms.id ? '更新成功' : '添加成功')
        getHasUser()
        window.location.reload()
    } else {
        drawer.value = false
        ElMessage.error(userParamms.id ? '更新失败' : '添加失败')
        getHasUser(userParamms.id ? pageNo.value : 1)
    }
}
const cancelClick = () => {
    drawer.value = false
}
const validatorUsername = ( rule:any,value: any, callBack: any) => {
    if (value.trim().length >= 5) {
        callBack()
    } else {
        callBack(new Error('用户名字至少五位'))
    }
}
const validatorname = ( rule:any,value: any, callBack: any) => {
    if (value.trim().length >= 3) {
        callBack()
    } else {
        callBack(new Error('用户昵称至少三位'))
    }
}
const validatorPassword = (rule:any, value: any, callBack: any) => {
    if (value.trim().length >= 6) {
        callBack()
    } else {
        callBack(new Error('用户密码至少五位'))
    }
}
const rules = {
    username: [{ required: true, trigger: 'blur', validator: validatorUsername }],
    name: [{ required: true, trigger: 'blur', validator: validatorname }],
    password: [{ required: true, trigger: 'blur', validator: validatorPassword }]
}
const setRole = async (row: User) => {

    Object.assign(userParamms, row)
    let result: AllRoleResponseData = await reqAllRole((userParamms.id) as number)
    if (result.code == 200) {
        allRole.value = result.data.allRolesList
        userRole.value = result.data.assignRoles
        drawer1.value = true
    }
}
const handleCheckAllChange = (val: boolean) => {
    userRole.value = val ? allRole.value : []
    isIndeterminate.value = false
}
const handleCheckedCitiesChange = (value: string[]) => {
    const checkedCount = value.length
    checkAll.value = checkedCount === allRole.value.length
    isIndeterminate.value = checkedCount > 0 && checkedCount < allRole.value.length
}
const confirmClick = async () => {
    let data: SetRoleData = {
        userId: (userParamms.id) as number,
        roleIdList: userRole.value.map(item => {
            return (item.id as number)
        })
    }
    let result = await reqSetUserRole(data)
    if (result.code == 200) {
        ElMessage.success('分配职位成功')
        drawer1.value = false
        getHasUser(pageNo.value)
    }
}
const deleteUser = async (userId: number) => {
    let result = await removeUser(userId)
    if (result.code == 200) {
        ElMessage.success('删除成功')
        getHasUser(userArr.value.length > 1 ? pageNo.value : pageNo.value - 1)
    }
}
const selectChange = (value: any) => {
    selectIdArr.value = value
}
const deleteSelectUser = async () => {
    let idList: any = selectIdArr.value.map(item => {
        return item.id
    })
    let result: any = await batchDeleteUser(idList)
    if (result.code == 200) {
        ElMessage.success('删除成功')
        getHasUser(userArr.value.length > 1 ? pageNo.value : pageNo.value - 1)
    }
    dialogVisible.value=false
}
const search=()=>{
    getHasUser()
    keywords.value=''
}
const reset=()=>{
    settingStore.refsh=!settingStore.refsh
}
</script>

<style scoped>
.form {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
</style>