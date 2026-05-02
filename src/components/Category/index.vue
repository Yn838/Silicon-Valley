<template>
    <div>
        <el-card >
            <el-form :inline="true">
                <el-form-item label="一级分类" >
                    <el-select :disabled="scene==0?false:true"  @change="handler" style="width: 90px;" v-model="categoryStore.c1Id">
                        <el-option :value="c1.id" v-for="(c1,index) in categoryStore.c1Arr":key="c1.id" :label="c1.name"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="二级分类">
                    <el-select :disabled="scene==0?false:true" @change="handler1" style="width: 90px;" v-model="categoryStore.c2Id">
                        <el-option :value="c2.id" v-for="(c2) in categoryStore.c2Arr":key='c2.id' :label="c2.name"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="三级分类" >
                    <el-select :disabled="scene==0?false:true" style="width: 90px;" v-model="categoryStore.c3Id">
                        <el-option :value="c3.id" v-for="(c3) in categoryStore.c3Arr":key='c3.id' :label="c3.name"></el-option>
                    </el-select>
                </el-form-item>
            </el-form>

        </el-card>
    </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import useCategoryStore from '@/store/category';
let categoryStore=useCategoryStore()
onMounted(()=>{
   getC1()
})
const getC1=()=>{
     categoryStore.getC1()
}
const handler=()=>{
    categoryStore.c2Id=''
    categoryStore.c3Id=''
    categoryStore.c3Arr=[]
    categoryStore.getC2()
}
const handler1=()=>{
    categoryStore.c3Id=''
    categoryStore.getC3()
}
defineProps(['scene'])
</script>

<style scoped>

</style>