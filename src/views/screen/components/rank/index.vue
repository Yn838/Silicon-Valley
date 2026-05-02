<template>
    <div class="box6">
        <div class="title">
            <p>热门景区排行</p>
            <img style="margin-top: 10px;" src="../../images/dataScreen-title.png" alt="" />
        </div>
        <div class="charts" ref="charts"></div>
    </div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue';
let charts=ref()
onMounted(()=>{
    let mycharts = echarts.init(charts.value)
    mycharts.setOption({
        title:{
            text:'景区排行',
            link:'https://zhuanlan.zhihu.com/p/32854215834',
            left:'50%',
            textStyle:{
                color:'green',
                fontSize:20
            },
            subtext:'各大景区排行',
            subtextStyle:{
                color:'white',
                fontSize:16
            }
        },
        xAxis:{
            type:'category'
        },
        yAxis:{

        },
        grid:{
            left:10,
            bottom:10,

        },
        series:[
            {
                type:'bar',
                data:[10,20,30,40,50,60,70,80],
                label:{
                    show:true,
                    position:'bottom',
                    color:'white'
                },
                itemStyle:{
                    borderRadius:[10,10,0,0],
                    color:'cyan'
                }
            }
        ]
    })
})
</script>

<style scoped lang="scss">
.box6 {
    margin-top: 10px;
    padding-top: 10px;
    width: 100%;
    height: 100%;
    background: url(../../images/dataScreen-main-lb.png) no-repeat;
    background-size: 100% 100%;

    .title {
        margin-top: 5px;
        p {
            color: #fff;
            font-size: 20px;
            letter-spacing: 2px;
        }
    }
    .charts{
        height: calc(100% - 30px);
    }
}
</style>