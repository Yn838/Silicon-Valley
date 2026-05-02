<template>
    <div class="box">
        <div class="top">
            <p class="title" >实时游客统计</p>
            <img style="margin-top: 10px;" src="../../images/dataScreen-title.png" alt="" />
            <p class="right">可预约总量<span>99999</span>人</p>
        </div>
        <div class="number">
            <span v-for="(item,index) in people" :key="index">{{ item }}</span>
        </div>
        <div class="charts" ref="charts">
        </div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import * as echarts from 'echarts'
import 'echarts-liquidfill'
 let charts=ref()
onMounted(()=>{
    let mycharts= echarts.init(charts.value)
    mycharts.setOption({
        title:{
            text:'水球图'
        },
        xAxis:{},
        yAxis:{},
        series:{
            type:'liquidFill',
            data:[0.6,0.4,0.2],
            radius:'90%'
        },
        grid:{
            left:0,
            right:0,
            top:0,
            bottom:0
        }
    })
})
let people=ref('215908人')
</script>

<style scoped lang="scss">
.box {
    margin-top: 10px;
    background: url(../../images/dataScreen-main-lb.png);
    background-size: 100% 100%;
    .top {
        margin-top: 10px;
        margin-left: 20px;
        .title {
            padding-top: 10px;
            color: white;
            font-size: 20px;
        }
        .right{
            float: right;
            color: white;
            font-size: 20px;
            span{
                color: yellowgreen;
            }
        }
    }
    .number{
        margin-top: 30px;
        padding: 10px;
        display: flex;
        span{
            flex: 1;
            height: 40px;
            text-align: center;
            line-height: 40px;
            background: url(../../images/total.png) no-repeat;
            background-size: 100% 100%;
            color: #29fcff;
        }
    }
    .charts{
        width: 100%;
        height: 250px;

    }
}
</style>