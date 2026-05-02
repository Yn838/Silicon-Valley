<template>
    <el-icon style="margin-right: 10px;" @click="changeIcon">
        <component :is="LayOutSettingStore.fold ? 'Fold' : 'Expand'"></component>
    </el-icon>
    <el-breadcrumb :separator-icon="ArrowRight">
        <el-breadcrumb-item v-for="(item,index) in $route.matched" :key="index" v-show="item.meta.title" :to="item.path">
            <el-icon >
                <component :is="item.meta.icon"></component>
            </el-icon>
            <span style="margin: 0px 5px;">{{ item.meta.title }}</span>
        </el-breadcrumb-item>
    </el-breadcrumb>
</template>
 
<script setup lang="ts">

import { ArrowRight } from '@element-plus/icons-vue';
import { useRoute } from 'vue-router';
import useLayOutSettingStore from '@/store/setting'
let $route=useRoute( )
let LayOutSettingStore = useLayOutSettingStore()
const changeIcon = () => {
    LayOutSettingStore.fold = !LayOutSettingStore.fold
}
</script>

<script lang="ts">
export default {
    name: "Breadcrummb"
}
</script>
<style scoped></style>