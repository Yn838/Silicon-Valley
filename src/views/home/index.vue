<template>
    <div>
        <el-card>
            <div class="box">
                <img :src="avatar" alt="" class="avatar">
                <div class="botton">
                    <h3 class="title">
                        {{ getTime() }}好!
                        {{ userStore.username }}
                    </h3>
                    <p class="subtitle">硅谷甄选运营平台</p>
                </div>
            </div>
        </el-card>
        <div class="bottom">
            <svg-icon name="welcome" width="600px" height="300px">

            </svg-icon>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/store/modules/user';
import { getTime } from '@/utils/time';
let userStore = useUserStore()
let avatar = userStore.avatar as string
</script>

<style scoped lang="scss">
.box {
    display: flex;

    .avatar {
        height: 100px;
        width: 100px;
        border-radius: 50%;
    }

    .botton {
        margin-left: 20px;

        .title {

            font-size: 36px;
            margin-top: 5px;
            margin-bottom: 30px;
            font-weight: 700;
        }

        .subtitle {
            font-style: italic;
            color: salmon;
        }
    }
}

.bottom {
    margin-top: 10px;
    display: flex;
    justify-content: center;
}
</style>