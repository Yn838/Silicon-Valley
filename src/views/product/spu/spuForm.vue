<template>
    <div>
        <el-form label-width="100px">
            <el-form-item label="SPU名称">
                <el-input placeholder="请您输入SPU名称" v-model="SpuParams.spuName"></el-input>
            </el-form-item>
            <el-form-item label="SPU品牌">
                <el-select style="width: 150px;" v-model="SpuParams.tmId" placeholder="请选择品牌">
                    <el-option :value="item.id" :label="item.tmName" v-for="item in AllTradeMark"
                        :key="item.id"></el-option>
                </el-select>
            </el-form-item>
            <el-form-item label="SPU描述">
                <el-input type="textarea" placeholder="请你输入描述" v-model="SpuParams.description"></el-input>
            </el-form-item>
            <el-form-item label="SPU图标">
                <el-upload v-model:file-list="imgList" action="/api/admin/product/fileUpload" list-type="picture-card"
                    :on-preview="handlePictureCardPreview" :on-remove="handleRemove" :before-upload="handlerUpload">
                    <el-icon>
                        <Plus />
                    </el-icon>
                </el-upload>

                <el-dialog v-model="dialogVisible">
                    <img w-full :src="dialogImageUrl" alt="Preview Image" style="width: 100%; height: 100%;" />
                </el-dialog>
            </el-form-item>
            <el-form-item label="SPU销售属性" label-width="150px">
                <el-select v-model="saleAttrIdAndValueName" style="width: 150px;"
                    :placeholder="unSelectSaleAttr.length ? `还未选择${unSelectSaleAttr.length}个` : '无'">
                    <el-option :value="`${item.id}:${item.name}`" v-for="(item) in unSelectSaleAttr" :key="item.id"
                        :label="item.name"></el-option>
                </el-select>
                <el-button @click="addSaleAttr" :disabled="!saleAttrIdAndValueName" style="margin-left: 10px;"
                    type="primary" size="small" icon="Plus">添加屬性</el-button>
                <el-table border style="margin: 10px 0" :data="saleAttr">
                    <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
                    <el-table-column prop="saleAttrName" label="销售属性名字" width="120px"></el-table-column>
                    <el-table-column label="销售属性值">
                        <template #="{ row }">
                            <el-tag @close="row.spuSaleAttrValueList.splice(index, 1)" style="margin: 0px 5px;"
                                v-for="(item, index) in row.spuSaleAttrValueList" :key="item.id" closable>
                                {{ item.saleAttrValueName }}
                            </el-tag>
                            <el-input v-model="row.saleAttrValue" @blur="toLook(row)" v-if="row.flag == true"
                                placeholder="请您输入属性值" size="small" style="width: 100px;"></el-input>
                            <el-button @click="toEdit(row)" v-else type="primary" size="small" icon="Plus"></el-button>

                        </template>
                    </el-table-column>
                    <el-table-column label="操作" width="120px">
                        <template #="{ $index }">
                            <el-button type="primary" size="small" icon="Delete"
                                @click="saleAttr.splice($index, 1)"></el-button>
                        </template>

                    </el-table-column>
                </el-table>
            </el-form-item>
            <el-form-item>
                <el-button :disabled="saleAttr.length > 0 ? false : true" type="primary" size="default"
                    @click=save>保存</el-button>
                <el-button type="primary" size="default" @click="cancel">取消</el-button>
            </el-form-item>
        </el-form>
    </div>
</template>

<script setup lang="ts">
import { reqAddOrUpdateSpu, reqAllSaleAttr, reqAllTradeMark, reqSpuHasSaleAttr, reqSpuImagelist } from '@/api/product/spu';
import type { AllTrademark, SaleAttr, HasSaleAttr, HasSaleAttrResponseData, SaleAttrResponseData, SpuData, SpuHasImg, SpuImg, SaleAttrValue, Trademark } from '@/api/product/spu/type';
import { ElMessage } from 'element-plus';
import { computed, ref } from 'vue';
let AllTradeMark = ref<Trademark[]>([])
let imgList = ref<SpuImg[]>([])
let saleAttr = ref<SaleAttr[]>([]);
let dialogImageUrl = ref<string>('')
// 全部销售属性
let allSaleAttr = ref<HasSaleAttr[]>([]);
let $emit = defineEmits(['changeScene'])
let dialogVisible = ref<boolean>(false)
let SpuParams = ref<SpuData>({
    id: undefined,
    category3Id: "",
    spuName: "",
    description: "",
    tmId: 0,
    spuImageList: null,
    spuSaleAttrList: null,
})
let saleAttrIdAndValueName = ref<string>('')
const cancel = () => {
    $emit('changeScene', {flag:0,params:'update'})
}
const initHasSpuData = async (spu: SpuData) => {
    SpuParams.value = spu
    let result: AllTrademark = await reqAllTradeMark()
    let result1: SpuHasImg = await reqSpuImagelist((spu.id as number))
    let result2: SaleAttrResponseData = await reqSpuHasSaleAttr((spu.id as number))
    let result3: HasSaleAttrResponseData = await reqAllSaleAttr()
    AllTradeMark.value = result.data
    imgList.value = result1.data.map(item => {
        return {
            name: item.imgName,
            url: item.imgUrl
        }
    })
    saleAttr.value = result2.data
    allSaleAttr.value = result3.data
}
const handlePictureCardPreview = (file: any) => {
    dialogVisible.value = true
    dialogImageUrl.value = file.url
}
const handleRemove = () => {

}
const handlerUpload = (file: any) => {
    if (file.type === 'image/png' || file.type === 'image/jpeg' || file.type === 'image/gif') {
        return true;
    } else {
        ElMessage.error('上传图片务必是IMG/PNG/JPEG')
        return false;
    }
}
let unSelectSaleAttr = computed(() => {
    let unSelectAttr = allSaleAttr.value.filter(item => {
        return saleAttr.value.every(item1 => {
            return item.name != item1.saleAttrName
        })
    })
    return unSelectAttr
})
const addSaleAttr = () => {

    const [baseSaleAttrIdStr, saleAttrName] = saleAttrIdAndValueName.value.split(':')
    const baseSaleAttrId = Number(baseSaleAttrIdStr)
    let newSaleAttr: SaleAttr = {
        baseSaleAttrId,
        saleAttrName,
        spuSaleAttrValueList: []
    }
    saleAttr.value.push(newSaleAttr)
    saleAttrIdAndValueName.value = ''
}
const toEdit = (row: SaleAttr) => {
    row.flag = true
    row.saleAttrValue = ''
}
const toLook = (row: SaleAttr) => {
    const { baseSaleAttrId, saleAttrValue } = row
    let newSaleAttrValue: SaleAttrValue = {
        baseSaleAttrId,
        saleAttrValueName: (saleAttrValue as string)
    }
    if ((saleAttrValue as string).trim() == '') {
        ElMessage.error('属性值不能为空')
        return
    }
    let repeat = row.spuSaleAttrValueList.find(item => {
        return item.saleAttrValueName == saleAttrValue
    })
    if (repeat) {
        ElMessage.error('属性值重复')
        return
    }
    row.spuSaleAttrValueList.push(newSaleAttrValue)
    row.flag = false
}
const save = async () => {
    SpuParams.value.spuImageList = imgList.value.map((item: any) => {
        return {
            imgName: item.name,//图片的名字
            imgUrl: (item.response && item.response.data) || item.url
        }
    });

    //2:整理销售属性的数据
    SpuParams.value.spuSaleAttrList = saleAttr.value;
    let result = await reqAddOrUpdateSpu(SpuParams.value)
    if (result.code == 200) {
        ElMessage.success(SpuParams.value.id ? '更新成功' : '添加成功')
        $emit('changeScene',{flag:0,params:SpuParams.value.id?"update":"add"})

    } else {
        ElMessage.error(SpuParams.value.id ? '更新失败' : '添加失败')
    }
}
const initAddSpu = async (c3Id: number | string) => {
    Object.assign(SpuParams.value, {
        id: undefined,
        category3Id: "",
        spuName: "",
        description: "",
        tmId: 0,
        spuImageList: null,
        spuSaleAttrList: null,
    })
    imgList.value=[]
    saleAttr.value=[]
    saleAttrIdAndValueName.value=''
    SpuParams.value.category3Id = c3Id
    let result: AllTrademark = await reqAllTradeMark()
    let result1: HasSaleAttrResponseData = await reqAllSaleAttr()
    AllTradeMark.value = result.data
    allSaleAttr.value = result1.data
}
defineExpose({ initHasSpuData, initAddSpu })
</script>

<style scoped></style>