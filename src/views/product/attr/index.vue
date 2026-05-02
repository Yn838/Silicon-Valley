<template>
    <div>
        <Category :scene="scene"></Category>
        <el-card style="margin: 10px 0px;">
            <div v-show="scene == 0">
                <el-button @click="addAttr" type="primary" icon="Plus"
                    :disabled="categoryStore.c3Id ? false : true">添加属性</el-button>
                <el-table border style="margin: 10px 0px;" :data="attrArr">
                    <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
                    <el-table-column prop="attrName" label="属性名称" width="120px"></el-table-column>
                    <el-table-column label="属性名名称">
                        <template #="{ row }">
                            <el-tag style="margin: 5px;" v-for="item in row.attrValueList" :key="item.id">{{
                                item.valueName }}</el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="120px">
                        <template #="{ row }">
                            <el-button @click="updateAttr(row)" type="primary" size="small" icon="Edit"></el-button>
                           
                            <el-popconfirm @confirm="deleteArrt(row.id)" :title="`您确定要删除${row.attrName}吗?`" width="200px">
                                <template #reference>
                                    <el-button type="primary" size="small"
                                icon="Delete"></el-button>
                                </template>
                            </el-popconfirm>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
            <div v-show="scene == 1">
                <el-form :inline="true">
                    <el-form-item label="属性名称">
                        <el-input v-model="attrParams.attrName" placeholder="请你输入属性名称"></el-input>
                    </el-form-item>
                </el-form>
                <el-button @click="addAttrValue" :disabled="attrParams.attrName ? false : true" type="primary"
                    size="default" icon="Plus">添加属性</el-button>
                <el-button type="primary" size="default" @click="cancel">取消</el-button>
                <el-table :data="attrParams.attrValueList" border style="margin: 10px 0px;">
                    <el-table-column label="序号" width="80px" type="index" align="center"></el-table-column>
                    <el-table-column label="属性值名称">
                        <template #="{ row, $index }">
                            <el-input :ref="(vc: any) => inputArr[$index] = vc" v-if="row.flag" @blur="toLook(row, $index)"
                                size="small" placeholder="请您输入属性名称" v-model="row.valueName"></el-input>
                            <div v-else @click="toEdit(row, $index)"> {{ row.valueName }}</div>
                        </template>
                    </el-table-column>
                    <el-table-column label="属性值操作">
                        <template #="{ $index }">
                            <el-button @click="() => attrParams.attrValueList.splice($index, 1)" type="primary"
                                icon="Delete" size="small"></el-button>
                        </template>
                    </el-table-column>
                </el-table>
                <el-button type="primary" size="default" @click="save"
                    :disabled="attrParams.attrValueList.length > 0 ? false : true">保存</el-button>
                <el-button type="primary" size="default" @click="cancel">取消</el-button>
            </div>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import { reqAddOrUpdateAttr, reqAttr, reqRemove } from '@/api/product/attr/index';
import type { AttrResponseData, Attr, AttrValue } from '@/api/product/attr/type';
import useCategoryStore from '@/store/category';
import { ElMessage } from 'element-plus';
import { watch, ref, reactive, nextTick, onBeforeUnmount } from 'vue';
let inputArr = ref<any>([])
let scene = ref<number>(0)
let categoryStore = useCategoryStore()
let attrArr = ref<Attr[]>([])

let attrParams = reactive<Attr>({
    attrName: '',
    attrValueList: [],
    categoryId: '',
    categoryLevel: 3,
})
watch(() => categoryStore.c3Id, async () => {
    attrArr.value = []
    if (!categoryStore.c3Id) {
        return
    }
    getAttr()

},
)
const getAttr = async () => {
    const { c1Id, c2Id, c3Id } = categoryStore
    let result: AttrResponseData = await reqAttr(c1Id, c2Id, c3Id)
    console.log(result);
    if (result.code == 200) {
        attrArr.value = result.data
    }

}
const addAttr = () => {
    Object.assign(attrParams, {
        attrName: '',
        attrValueList: [],
        categoryId: '',
        categoryLevel: 3,
    })
    scene.value = 1

}
const updateAttr = (row: Attr) => {
    scene.value = 1
    Object.assign(attrParams, JSON.parse(JSON.stringify(row)))
}
const cancel = () => {
    scene.value = 0
}
const addAttrValue = () => {
    attrParams.attrValueList.push({
        valueName: '',
        flag: true
    })
    nextTick(() => {
        inputArr.value[attrParams.attrValueList.length - 1].focus()
    })
}
const save = async () => {
    attrParams.categoryId = categoryStore.c3Id
    let result: any = await reqAddOrUpdateAttr(attrParams)
    if (result.code == 200) {
        scene.value = 0
        ElMessage.success(attrParams.id ? '修改成功' : '添加成功')
        getAttr()
    } else {
        ElMessage.error(attrParams.id ? '修改失败' : '添加失败')
    }

}
const toLook = (row: AttrValue, $index: number) => {
    if (row.valueName.trim() == '') {
        attrParams.attrValueList.splice($index, 1)
        ElMessage.error('属性值不能为空')
    }
    let repeat = attrParams.attrValueList.find((item) => {
        if (item != row) {
            return item.valueName === row.valueName
        }
    })
    if (repeat) {
        ElMessage.error('属性值不能重复')
        attrParams.attrValueList.splice($index, 1)
        return
    }
    row.flag = false
}
const toEdit = (row: AttrValue, $index: number) => {
    row.flag = true
    nextTick(() => {
        inputArr.value[$index].focus()
    })
}
const deleteArrt = async (attrId: number) => {
    let result: any = await reqRemove(attrId)
    if (result.code == 200) {
        ElMessage.success('删除成功')
        getAttr()
    } else {
        ElMessage.error('删除失败')
    }
}
onBeforeUnmount(()=>{
    categoryStore.$reset()
})
</script>

<style scoped></style>