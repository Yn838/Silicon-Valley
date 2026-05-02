<template>
    <div class="box5">
        <div class="title">
            <p>未来七天游客数量趋势图</p>
            <img style="margin-top: 10px;" src="../../images/dataScreen-title.png" alt="" />
        </div>
        <div class="charts" ref="line"></div>
    </div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { onMounted, ref } from 'vue';
let line = ref()
onMounted(() => {
    let mycharts = echarts.init(line.value)
    mycharts.setOption({
        title: {
            text: '访问量'
        },
        xAxis: {
            type: 'category',
            boundaryGap: 'false',
            splitLine:{
                show:false
            },
            data:['周一','周二','周三','周四','周五','周六','周日'],
            axisLine:{
                show:true
            },
            axisTick:{
                show:true
            }
        },
        yAxis: {
            splitLine:{
                show:false
            },
            axisLine:{
                show:true
            },
            axisTick:{
                show:true
            }
        },
        grid: {
            left: 40,
            top: 0,
            right: 20,
            bottom: 20
        },
        series: [
            {
                type: 'line',
                data: [130, 404, 100, 807, 99, 1000, 700],
                smooth: true,
                // 线条颜色
                itemStyle: {
                    color: '#4b8cff'
                },
                // 渐变填充
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(75, 140, 255, 0.6)' },
                        { offset: 1, color: 'rgba(75, 140, 255, 0.1)' }
                    ])
                },
                // 线条宽度
                lineStyle: {
                    width: 3
                },
                // 标记点
                symbol: 'circle',
                symbolSize: 6
            }
        ]
    })
})
</script>

<style scoped lang="scss">
.box5 {
    width: 100%;
    height: 100%;
    background: url(../../images/dataScreen-main-cb.png);
    background-size: 100% 100%;
    margin: 0px 10px;

    .title {
        margin-left: 10px;

        p {
            color: #fff;
            font-size: 20px;
        }

    }

    .charts {
        height: calc(100% - 40px);

    }
}
</style>