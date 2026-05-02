<template>
    <div>
        <div class="box7">
            <div class="title">
                <p>年度游客量对比</p>
                <img style="margin-top: 10px;" src="../../images/dataScreen-title.png" alt="" />
            </div>
            <div class="charts" ref="charts">

            </div>
        </div>

    </div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue';
let charts = ref()
onMounted(() => {
    let mycharts = echarts.init(charts.value)
    mycharts.setOption({
        title: {
            text: '散点图',
            textStyle: {
                color: 'white'
            }
        },
        xAxis: {
            type: 'category',
        },
        yAxis: {
            show: false
        },
        grid: {
            top: 20,
            right: 0,
            left: 20,
            bottom: 10
        },
        series: {
            type: 'scatter',
            data: [33, 604, 406, 807, 1231, 554, 987],
            symbol:'arrow',
            symbolSize:16
        }
    })
})
</script>

<style scoped lang="scss">
.box7 {
    margin-top: 10px;
    width: 100%;
    height: 100%;
    background: url(../../images/dataScreen-main-lb.png) no-repeat;
    background-size: 100% 100%;

    .title {
        margin-top: 5px;
        margin-left: 20px;

        p {
            color: #fff;
            font-size: 16px;
            letter-spacing: 2px;
        }
    }

    .charts {
        height: calc(100% - 30px);
    }
}
</style>