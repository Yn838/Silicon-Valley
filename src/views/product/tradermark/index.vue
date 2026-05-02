<template>
    <div>
        <el-card class="box-card">
            <el-button type="primary" size="default" icon="Plus" @click="addTrademark">添加品牌</el-button>
            <el-table style="margin: 10px 0px;" border :data="trademarkArr">
                <el-table-column type="index" label="序号" width="80px" align="center"></el-table-column>
                <el-table-column prop="tmName" label="品牌名称"></el-table-column>
                <el-table-column label="品牌LOGO">
                    <template #="{ row }">
                        <img :src="row.logoUrl" alt="未有图片" style="width: 100px; height: 100px;">
                    </template>
                </el-table-column>
                <el-table-column label="品牌操作">
                    <template #="{ row }">
                        <el-button type="primary" size="small" icon="Edit" @click="updateTrademark(row)"></el-button>

                        <el-popconfirm :title="`您确认删除${row.tmName}?`" width="250" icon="Delete" @confirm="removeTradeMark(row.id)">
                            <template #reference>
                                <el-button type="primary" size="small" icon="Delete"></el-button>
                            </template>
                        </el-popconfirm>
                    </template>
                </el-table-column>
            </el-table>
        </el-card>
        <el-pagination v-model:current-page="pageNo" v-model:page-size="limit" :page-sizes="[1, 3, 5, 7, 9]"
            :background="true" layout=" prev, pager, next, jumper,->,total, sizes" :total="total"
            @current-change="getHasTrademark" @size-change="sizeChange" />
        <el-dialog v-model="dialogFormVisible" :title="trademarkParams.id ? '修改品牌' : '添加品牌'" width="500" height="700">
            <el-form ref="formRef" style="width: 80%;" :model="trademarkParams" :rules="rules">
                <el-form-item label="品牌名称" label-width="100px" prop="tmName">
                    <el-input v-model="trademarkParams.tmName" placeholder="请输入品牌名称"></el-input>
                </el-form-item>
                <el-form-item label="品牌LOGO" label-width="100px" prop="logoUrl">
                    <el-upload class="avatar-uploader" action="/api/admin/product/fileUpload" :show-file-list="false"
                        :on-success="handleAvatarSuccess" :before-upload="beforeAvatarUpload" :headers="uploadHeaders">
                        <img v-if="trademarkParams.logoUrl" :src="trademarkParams.logoUrl" class="avatar" />
                        <el-icon v-else class="avatar-uploader-icon">
                            <Plus />
                        </el-icon>
                    </el-upload>
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button type="primary" @click="cancel">取消</el-button>
                <el-button type="primary" @click="confirm">确定</el-button>
            </template>
        </el-dialog>
    </div>

</template>

<script setup lang="ts">
import { useUserStore } from '@/store/modules/user'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage, type UploadProps } from 'element-plus'
import { nextTick, onMounted, reactive, ref } from 'vue';
import { reqAddOrUpdateTrademark, reqDeleteTrademark, reqHasTrademark } from '@/api/product/trademark';
import type { Records, TradeMark, TradeMarkResponseData } from '@/api/product/trademark/type';
const userStore = useUserStore()
let formRef = ref()
let pageNo = ref<number>(1)
let limit = ref<number>(3)
let total = ref<number>()
const uploadHeaders = ref({
    token: userStore.token
})
let trademarkArr = ref<Records>([])
let dialogFormVisible = ref<boolean>(false)
let trademarkParams = reactive<TradeMark>({
    tmName: '',
    logoUrl: ''
})
const getHasTrademark = async () => {
    let result: TradeMarkResponseData = await reqHasTrademark(pageNo.value, limit.value)
    if (result.code == 200) {
        total.value = result.data.total
        trademarkArr.value = result.data.records
    }
    console.log(result);

}
onMounted(() => {
    getHasTrademark()
})
// const changePageNo=()=>{
//     getHasTrademark()
// }
const sizeChange = () => {
    pageNo.value = 1
    getHasTrademark()
}
const addTrademark = () => {
    dialogFormVisible.value = true
    trademarkParams.id = 0
    trademarkParams.logoUrl = ''
    trademarkParams.tmName = ''
    nextTick(() => {
        formRef.value.clearValidate('tmName')
        formRef.value.clearValidate('logoUrl')
    })
}
const updateTrademark = (row: TradeMark) => {
    nextTick(() => {
        formRef.value.clearValidate('tmName')
        formRef.value.clearValidate('logoUrl')
    })
    dialogFormVisible.value = true
    // trademarkParams.id=row.id
    // trademarkParams.tmName=row.tmName
    // trademarkParams.logoUrl=row.logoUrl
    Object.assign(trademarkParams, row)
}
const cancel = () => {
    dialogFormVisible.value = false
}
const confirm = async () => {
    await formRef.value.validate()
    let result: any = await reqAddOrUpdateTrademark(trademarkParams)
    if (result.code == 200) {
        dialogFormVisible.value = false
        ElMessage.success(trademarkParams.id ? '修改品牌成功' : '添加品牌成功')

    } else {
        ElMessage.error(trademarkParams.id ? '修改品牌失败' : '添加品牌失败')

    }
    getHasTrademark()
}
const beforeAvatarUpload: UploadProps['beforeUpload'] = (rawFile) => {
    if (rawFile.type == 'image/png' || rawFile.type == 'image/jpeg' || rawFile.type == 'image/jpg' || rawFile.type == 'image/gif') {
        if (rawFile.size / 1024 / 1024 < 4) {
            return true
        } else {
            ElMessage.error('上传文件大小小于4M')
            return false
        }
    } else {
        ElMessage.error('上传文件格式务必是图片格式')
        return false
    }
}
const handleAvatarSuccess: UploadProps['onSuccess'] = (
    response,
    uploadFile
) => {
    trademarkParams.logoUrl = response.data
    formRef.value.clearValidate('logoUrl')
}
const validatorTmName = (rule: any, value: any, callBack: any) => {
    //是当表单元素触发blur时候,会触发此方法
    //自定义校验规则
    if (value.trim().length >= 2) {
        callBack();
    } else {
        //校验未通过返回的错误的提示信息
        callBack(new Error('品牌名称位数大于等于两位'))
    }
}
const validatorLogoUrl = (rule: any, value: any, callBack: any) => {
    if (value) {
        callBack();
    } else {
        callBack(new Error('LOGO图片务必上传'))
    }
}
//表单校验规则对象
const rules = {
    tmName: [
        //required:这个字段务必校验,表单项前面出来五角星
        //trigger:代表触发校验规则时机[blur、change]
        { required: true, trigger: 'blur', validator: validatorTmName }
    ],
    logoUrl: [
        { required: true, trigger: 'change', validator: validatorLogoUrl }
    ]
}
const removeTradeMark=async(id:number)=>{
   let result= await reqDeleteTrademark(id)
   if(result.code==200){
    ElMessage.success('删除品牌成功')
    getHasTrademark()
   }else{
    ElMessage.error('删除品牌失败')
   }
}
</script>

<style scoped>
.avatar-uploader .avatar {
    width: 178px;
    height: 178px;
    display: block;
}
</style>

<style>
.avatar-uploader .el-upload {
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
    border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 178px;
    height: 178px;
    text-align: center;
}
</style>