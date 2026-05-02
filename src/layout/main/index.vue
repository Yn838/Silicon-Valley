<template>
    <div>
        <router-view v-slot="{ Component }">
            <transition name="fade" mode="out-in" >
                <component v-if="flag" :is="Component" />
            </transition>
        </router-view>
    </div>
</template>

<script setup lang="ts">
import useLayOutSettingStore from '@/store/setting';
import { nextTick, watch } from 'vue';
import { ref } from 'vue';
let flag=ref(true)
let layoutSettingStore=useLayOutSettingStore()
watch(()=>layoutSettingStore.refsh,()=>{
    flag.value=false
    nextTick(()=>{
        flag.value=true
    })
})
</script>
<script  lang="ts">
export default{
    name:"Main"
}
</script>
<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all .3s ;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scale(0);
}
.fade-enter-to,
.fade-leave-from {
  opacity: 1;
  transform: scale(1);
}
</style>