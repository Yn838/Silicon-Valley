<template>
    <div>
        <Category :scene="scene"></Category>
        <el-card style="margin: 10px 0px;">
            <div v-show="scene == 0">
                <el-button @click="addSpu" type="primary" size="default" icon="Plus" :disabled="!categoryStore.c3Id">
                    增加SPU
                </el-button>
                <el-table style="margin: 10px 0px;" border :data="records">
                    <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
                    <el-table-column label="SPU名称" prop="spuName"></el-table-column>
                    <el-table-column label="SPU描述" prop="description" show-overflow-tooltip></el-table-column>
                    <el-table-column label="SPU操作">
                        <template #="{ row }">
                            <el-button type="primary" size="small" icon="Plus" title="添加SKU"
                                @click="addSku(row)"></el-button>
                            <el-button type="primary" size="small" icon="Edit" @click="updateSpu(row)"
                                title="修改SKU"></el-button>
                            <el-button type="primary" size="small" icon="View" title="查看SKU列表"
                                @click="findSpu(row)"></el-button>
                            <el-popconfirm :title="`你确定删除${row.spuName}吗?`" width="200px" @confirm="deleteSpu(row)">
                                <template #reference>
                                    <el-button type="primary" size="small" icon="Delete" title="删除SKU"
                                        @click=""></el-button>
                                </template>
                            </el-popconfirm>

                        </template>
                    </el-table-column>
                </el-table>
                <el-pagination v-model:current-page="pageNo" v-model:page-size="pageSize" :page-sizes="[1, 3, 5, 7, 9]"
                    :background="true" layout="prev, pager, next, jumper,->,sizes,total" :total="total"
                    @current-change="getHasSpu" @size-change="changeSize" />
            </div>
            <SpuForm ref="spu" v-show="scene == 1" @changeScene="changeScene"></SpuForm>
            <SkuForm ref="sku" v-show="scene == 2" @changeScene="changeScene"></SkuForm>
            <el-dialog v-model="show" title="SKU列表">
                <el-table border :data="skuArr">
                    <el-table-column label="SKU名称" prop="skuName"></el-table-column>
                    <el-table-column label="SKU价格" prop="price"></el-table-column>
                    <el-table-column label="SKU重量" prop="weight"></el-table-column>
                    <el-table-column label="SKU图片">
                        <template #="{ row }">
                            <img :src="row.skuDefaultImg" alt="" style="width: 100px; height: 100px;">
                        </template>
                    </el-table-column>
                </el-table>
            </el-dialog>
        </el-card>
    </div>
</template>

<script setup lang="ts">
import { nextTick, onBeforeMount, ref, watch } from 'vue';
import useCategoryStore from '@/store/category';
import { reqHasSpu, reqRemoveSpu, reqSkuList } from '@/api/product/spu';
import type { HasSpuResponseData, Records, SkuData, SkuInfoData, SpuData } from '@/api/product/spu/type';
import SkuForm from './skuForm.vue';
import SpuForm from './spuForm.vue';
import { ElMessage } from 'element-plus';
let total = ref<number>(0)
let categoryStore = useCategoryStore()
let scene = ref<number>(0)
let pageNo = ref<number>(1)
let pageSize = ref<number>(3)
let records = ref<Records>([])
let spu = ref<any>()
let sku = ref<any>()
let skuArr = ref<SkuData[]>([])
let show = ref<boolean>(false)
watch(() => categoryStore.c3Id, () => {
    if (!categoryStore.c3Id) return
    getHasSpu()
})
const getHasSpu = async (pager = 1) => {
    pageNo.value = pager
    let result: HasSpuResponseData = await reqHasSpu(pageNo.value, pageSize.value, categoryStore.c3Id)
    if (result.code == 200) {
        records.value = result.data.records
        total.value = result.data.total
    }


}
const changeSize = () => {
    getHasSpu()
}
const addSpu = () => {
    scene.value = 1
    spu.value.initAddSpu(categoryStore.c3Id)
}
const changeScene = (obj: any) => {
    scene.value = obj.flag
    if (obj.params == 'update') {
        getHasSpu(pageNo.value)
    } else {
        getHasSpu()
    }

}
const updateSpu = (row: SpuData) => {
    scene.value = 1

    spu.value.initHasSpuData(row)
}
const addSku = async (row: SpuData) => {

    scene.value = 2
    await nextTick()
    sku.value.initSkuData(categoryStore.c1Id, categoryStore.c2Id, row)
}
const findSpu = async (row: SpuData) => {
    let result: SkuInfoData = await reqSkuList((row.id as number))
    if (result.code == 200) {
        skuArr.value = result.data
        await nextTick()
        show.value = true
    }
}
const deleteSpu = async (row: SpuData) => {
    let result: any = await reqRemoveSpu((row.id as number))
    if (result.code == 200) {
        ElMessage.success('删除成功')
        if (records.value.length === 1 && pageNo.value > 1) {
            pageNo.value--
        }
    } else {
        ElMessage.error('删除失败')
    }
    getHasSpu()
}
onBeforeMount(() => {
    categoryStore.$reset()
})
</script>

<style scoped></style>