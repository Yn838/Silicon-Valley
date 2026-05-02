<template>
   <div>
      <el-form label-width="100px">
         <el-form-item label="SKU名称">
            <el-input placeholder="SKU名称" v-model="skuParams.skuName"></el-input>
         </el-form-item>
         <el-form-item label="价格(元)">
            <el-input placeholder="价格(元)" v-model="skuParams.price"> </el-input>
         </el-form-item>
         <el-form-item label="重量(g)">
            <el-input placeholder="重量(g)" v-model="skuParams.weight"></el-input>
         </el-form-item>
         <el-form-item label="SKU描述">
            <el-input placeholder="SKU描述" v-model="skuParams.skuDesc"></el-input>
         </el-form-item>
         <el-form-item label="平台属性">
            <el-form :inline="true">
               <el-form-item :label="item.attrName" v-for="item in attrArr" :key="item.id" style="width: 200px;">
                  <el-select v-model="item.attrIdAndValueId">
                     <el-option :value="`${item.id}:${attrValue.id}`" :label="attrValue.valueName"
                        v-for="(attrValue) in item.attrValueList" :key="attrValue.id"></el-option>
                  </el-select>
               </el-form-item>

            </el-form>
         </el-form-item>
         <el-form-item label="销售属性">
            <el-form :inline="true">
               <el-form-item :label="item.saleAttrName" v-for="item in saleAttr" :key="item.id" style="width: 200px;">
                  <el-select v-model="item.saleIdAndValueId">
                     <el-option :value="`${item.id}:${saleAttrVale.id}`"
                        v-for="saleAttrVale in item.spuSaleAttrValueList" :key="saleAttrVale.id"
                        :label="saleAttrVale.saleAttrValueName"></el-option>

                  </el-select>
               </el-form-item>

            </el-form>
         </el-form-item>
         <el-form-item label="图片名称">
            <el-table border :data="imgArr" ref="table">
               <el-table-column type="selection" width="80px" align="center">
               </el-table-column>
               <el-table-column label="图片">
                  <template #="{ row }">
                     <img :src="row.imgUrl" alt="" style="width:200px;height:200px;object-fit:cover;">
                  </template>
               </el-table-column>
               <el-table-column label="名称" prop="imgName"></el-table-column>
               <el-table-column label="操作">
                  <template #="{ row }">
                     <el-button type="primary" size="default" @click="handler(row)">设置默认</el-button>
                  </template>
               </el-table-column>
            </el-table>
         </el-form-item>
         <el-form-item>
            <el-button type="primary" size="default" @click="save">保存</el-button>
            <el-button type="primary" size="default" @click="cancel">取消</el-button>
         </el-form-item>
      </el-form>
   </div>
</template>

<script setup lang="ts">
import { reqAttr } from '@/api/product/attr'
import { reqAddSku, reqSpuHasSaleAttr, reqSpuImagelist } from '@/api/product/spu'
import type { SkuData, } from '@/api/product/spu/type';
import { ElMessage } from 'element-plus';
import { reactive, ref } from 'vue';
let $emit = defineEmits(['changeScene'])
let attrArr = ref<any>([])
let saleAttr = ref<any>([])
let imgArr = ref<any>([])
let table = ref<any>()
let skuParams = reactive<SkuData>({
   category3Id: '',
   spuId: '',
   tmId: '',
   skuName: '',
   price: '',
   weight: '',
   skuDesc: '',
   skuDefaultImg: '',

   // 平台属性集合
   skuAttrValueList: [

   ],

   // 销售属性集合
   skuSaleAttrValueList: [

   ]
})
const cancel = () => {
   $emit('changeScene', { flag: 0, params: '' })
}
const initSkuData = async (c1Id: number | string, c2Id: number | string, spu: any) => {
   Object.assign(skuParams,{
      category3Id: '',
      spuId: '',
      tmId: '',
      skuName: '',
      price: '',
      weight: '',
      skuDesc: '',
      skuDefaultImg: '',
   // 平台属性集合
      skuAttrValueList: [],
   // 销售属性集合
   skuSaleAttrValueList: []
   }) 
   skuParams.category3Id = spu.category3Id
   skuParams.spuId = spu.id
   skuParams.tmId = spu.tmId
   const result = await reqAttr(c1Id, c2Id, spu.category3Id)
   const result1 = await reqSpuHasSaleAttr(spu.id)
   const result2 = await reqSpuImagelist(spu.id)
   attrArr.value = result.data
   saleAttr.value = result1.data
   imgArr.value = result2.data
}
const handler = (row: any) => {
   imgArr.value.forEach((item: any) => {
      table.value.toggleRowSelection(item, false)
   })
   table.value.toggleRowSelection(row, true)
   skuParams.skuDefaultImg = row.imgUrl
}
const save = async() => {
   skuParams.skuAttrValueList = attrArr.value.reduce((prev: any, next: any) => {
      if (next.attrIdAndValueId) {
         let [attrId, valueId] = next.attrIdAndValueId.split(':')
         prev.push({
            attrId, valueId
         })

      }
      return prev
   }, [])
   skuParams.skuSaleAttrValueList = saleAttr.value.reduce((prev: any, next: any) => {
      if (next.saleIdAndValueId) {
         let [saleAttrId, saleAttrValueId] = next.saleIdAndValueId.split(':');
         prev.push({
            saleAttrId, saleAttrValueId
         })
      }
      return prev;
   }, [])
     let result= await reqAddSku(skuParams)
     if(result.code==200){
      ElMessage.success('添加SKU成功')
      $emit('changeScene',{flag:0,params:''})
     }else{
      ElMessage.error('添加SKU失败')
     }
}
defineExpose({
   initSkuData
})
</script>

<style scoped></style>