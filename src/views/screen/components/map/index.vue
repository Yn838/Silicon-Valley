<template>
  <div class="box5" ref="map"></div>
</template>

<script setup lang="ts">
import { onMounted, ref, onUnmounted } from 'vue';
import * as echarts from 'echarts'
import chinaJSON from './china.json'
// 引入你的飞机图片（注意：这里是你项目里的png路径）
import feiji from './飞机.png'

const map = ref<HTMLDivElement>()
let mycharts: echarts.ECharts | null = null

echarts.registerMap('china', chinaJSON as any)

onMounted(() => {
  if (!map.value) return
  mycharts = echarts.init(map.value)

  mycharts.setOption({
    geo: {
      map: 'china',
      roam: true,
      left: 72,
      top: 66,
      right: 72,
      bottom: 0,
      label: {
        show: true,
        color: 'white',
        fontSize: 12
      },
      itemStyle: {
        color: {
          type: 'linear-gradient',
          x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [
            { offset: 0, color: '#7B61FF' },
            { offset: 1, color: '#372B8E' }
          ]
        },
        opacity: 0.8
      },
      emphasis: {
        itemStyle: {
          color: 'red'
        },
        label: {
          fontSize: 14 // 这里你之前写30，太大了，改成14更合适
        }
      }
    },
    series: [
      {
        type: 'lines',
        zlevel: 2,
        data: [
          { coords: [[116.46, 39.92], [120.19, 30.26]] }, // 北京 → 杭州
          { coords: [[121.48, 31.22], [104.06, 30.67]] }, // 上海 → 成都
          { coords: [[113.23, 23.16], [108.95, 34.27]] }, // 广州 → 西安
          { coords: [[106.54, 29.59], [118.78, 32.04]] }, // 重庆 → 南京
          { coords: [[126.63, 45.75], [114.48, 38.03]] }, // 哈尔滨 → 石家庄
          { coords: [[103.73, 36.03], [113.65, 34.76]] }, // 兰州 → 郑州
          { coords: [[119.30, 26.08], [117.00, 36.67]] }, // 福州 → 济南
          { coords: [[114.06, 22.54], [110.35, 20.02]] },
          { coords: [[121.5, 24.04], [102.71, 25.04]] }   // 深圳 → 海口
        ],
        lineStyle: {
          color: '#36bfff',
          width: 2,
          curveness: 0.28,
          opacity: 0.7
        },
        effect: {
          show: true,
          // 关键修改：symbol 直接传入你import的图片地址
          symbol: `image://${feiji}`,
          period: 3.5,
          trailLength: 0.28,
          symbolSize: 30 // 你之前写6太小了，改成18才能看清飞机
        }
      }
    ]
  })
})

// 组件销毁时释放实例，防止内存泄漏
onUnmounted(() => {
  mycharts?.dispose()
})
</script>

<style scoped>
.box5 {
  width: 100%;
  height: 100%;
}
</style>