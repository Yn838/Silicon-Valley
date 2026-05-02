<template>
    <div class="box2">
        <div class="title">
            <p>年龄比例</p>
            <img style="margin-top: 10px;" src="../../images/dataScreen-title.png" alt="" />
        </div>
        <div class="charts" ref="charts"></div>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import * as echarts from 'echarts'
let charts = ref()
onMounted(() => {
    let mychart = echarts.init(charts.value)
    let option = {
        tooltip: {
            trigger: 'item'
        },
        legend: {
            right:30,
            top:40,
            orient:'vertical',
            textStyle:{
                color:'white',
                fontSize:14
            }
        },
        series: [
            {
                name: 'Access From',
                type: 'pie',
                radius: ['40%', '70%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 10,
                    borderColor: '#fff',
                    borderWidth: 2
                },
                label: {
                    show: true,
                    position: 'inside',
                    color:'white'
                },

                labelLine: {
                    show: false
                },
                data: [
                    { value: 1048, name: '军事' },
                    { value: 735, name: '娱乐' },
                    { value: 580, name: '直播' },
                    { value: 484, name: '新闻' },
                    { value: 300, name: '财经' }
                ]
            }
        ],
        grid:{
            left:0,
            right:0,
            top:0,
            bottom:0
        }
    };
    mychart.setOption(option)
})
</script>

<style scoped lang="scss">
.box2 {
    margin-top: 10px;
    width: 100%;
    height: 100%;
    background: url(../../images/dataScreen-main-lb.png) no-repeat;
    background-size: 100% 100%;
    padding: 15px;

    .title {

        p {
            color: #fff;
            font-size: 20px;
            letter-spacing: 2px;
        }
    }

    .charts {
        height: 260px;
    }
}
</style>