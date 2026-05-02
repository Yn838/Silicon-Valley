<template>
  <div class="box1">
    <div class="title">
      <p>男女比例</p>
      <img style="margin-top: 10px;" src="../../images/dataScreen-title.png" alt="" />
    </div>
    <div class="sex">
      <div class="man">
        <img src="../../images/man.png" alt="" />
      </div>
      <div class="woman">
        <img src="../../images/woman.png" alt="" />
      </div>
    </div>
    <div class="rate">
      <p>男士 58%</p>
      <p>女士 42%</p>
    </div>
    <div class="charts" ref="charts"></div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, onUnmounted } from 'vue';
import * as echarts from 'echarts'

const charts = ref<HTMLDivElement>()
let mycharts: echarts.ECharts | null = null

const initChart = () => {
  if (!charts.value) return
  mycharts = echarts.init(charts.value)

  const option = {
    title: {
      show: false
    },
    xAxis: {
      show: false,
      min: 0,
      max: 100
    },
    yAxis: {
      show: false,
      type: 'category'
    },

    series: [
      // 男士蓝色 58%
      {
        type: 'bar',
        data: [58],
        barWidth: 24,
        z: 10,
        itemStyle: {
          color: '#409EFF',
          borderRadius: 10
        }
      },
      // 女士粉色 42% 重叠打底
      {
        type: 'bar',
        data: [100],
        barWidth: 24,
        barGap: '-100%',
        itemStyle: {
          color: 'pink',
          borderRadius: 10,
          opacity: 0.6
        }
      }
    ],
    grid: {
      left: 10,
      right: 10,
      top: 0,
      bottom: 0
    }
  }

  mycharts.setOption(option)
}

// 窗口自适应
const resizeChart = () => {
  mycharts?.resize()
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', resizeChart)
})

// 销毁监听
onUnmounted(() => {
  window.removeEventListener('resize', resizeChart)
  mycharts?.dispose()
})
</script>

<style scoped lang="scss">
.box1 {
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

  .sex {
    display: flex;
    justify-content: space-around;
    margin: 15px 0;

    .man {
      width: 111px;
      height: 115px;
      background: url(../../images/man-bg.png) no-repeat center;
      background-size: 100% 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      img {
        width: 40px;
      }
    }

    .woman {
      width: 111px;
      height: 115px;
      background: url(../../images/woman-bg.png) no-repeat center;
      background-size: 100% 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      img {
        width: 40px;
      }
    }
  }

  .rate {
    display: flex;
    justify-content: space-between;
    padding: 0 20px;
    color: #fff;
    font-size: 16px;
  }

  .charts {
    height: 100px;
    width: 100%;
  }
}
</style>