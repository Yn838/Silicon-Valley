<template>
    <div class="top">
        <div class="left">
            <span class="lbtn" @click="goHome">首页</span>
        </div>
        <div class="center">
            <div class="title">智慧旅游可视化大数据展示平台</div>
        </div>
        <div class="right">
            <span class="rbtn">统计报告</span>
            <span class="rtitle">当前时间:{{ time }}</span>
        </div>
    </div>
</template>

<script setup lang="ts">
import moment from 'moment';
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
let time = ref(moment().format('YYYY年MM月DD日 hh:mm:ss'))
let $router=useRouter()
let timer=ref<number>()
onMounted(()=>{
    timer.value= setInterval(() => {
        time.value=moment().format('YYYY年MM月DD日 hh:mm:ss')
    }, 1000);
})

const goHome=()=>{
    $router.push('/home')
}
onBeforeUnmount(()=>{
    clearInterval(timer.value)
})
</script>

<style scoped lang="scss">
.top{
    width: 100%;
    height: 40px;
    display: flex;
    .left{
        flex:1.5;
        background: url(../../images/dataScreen-header-left-bg.png) no-repeat;
        background-size: cover;
        .lbtn{
            width: 150px;
            height: 40px;
            float: right;
            background: url(../../images/dataScreen-header-btn-bg-l.png) no-repeat;
            background-size: 100% 100%;
            text-align: center;
            line-height: 40px;
            color: #29fcff;
            font-size: 20px;
        }
    }
    .center{
        flex: 2;
        .title{
            width: 100%;
            height: 74px;
            background: url(../../images/dataScreen-header-center-bg.png) no-repeat;
            background-size: 100% 100%;
            text-align: center;
            line-height: 74px;
            font-size: 30px;
            color: #29fcff;
        }
    }
    .right{
        flex: 1.5;
        background: url(../../images/dataScreen-header-left-bg.png) no-repeat;
        background-size: cover;
        display: flex;
        justify-content: space-between;
        .rbtn{
            width: 150px;
            height: 40px;
            background: url(../../images/dataScreen-header-btn-bg-r.png) no-repeat;
            background-size: 100% 100%;
            text-align: center;
            line-height: 40px;
            color: #29fcff;
        }
        .rtitle{
            color: #29fcff;
            margin-right: 10px;
            font-size: 20px;
            text-align: center;
            line-height: 40px;
        }
    }
}
</style>