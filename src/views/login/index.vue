<template>
    <div class="login_container">
        <el-row>
            <el-col :span="12" :xs="0"></el-col>
            <el-col :span="12" :xs="24">
                <el-form ref="loginForms" class="login_form" :model="loginForm" :rules="rules" >
                    <h1>Hello</h1>
                    <h2>欢迎来到硅谷甄选</h2>
                    <el-form-item prop="username">
                        <el-input :prefix-icon="User" v-model="loginForm.username" ></el-input>
                    </el-form-item>
                    <el-form-item prop="password">
                        <el-input type="password" :prefix-icon="Lock" v-model="loginForm.password" show-password></el-input>
                    </el-form-item>
                    <el-form-item>
                        <el-button :loading="loading" class="login_btn" type="primary" size="default" @click="login">登入</el-button>
                    </el-form-item>
                </el-form>
            </el-col>
        </el-row>
    </div>
</template>

<script setup lang="ts">
import {User,Lock}  from '@element-plus/icons-vue';
import { reactive,ref} from 'vue';
import {useUserStore} from '@/store/modules/user';
import { useRouter,useRoute } from 'vue-router';
import { ElNotification } from 'element-plus';
import { getTime } from '@/utils/time';
const $router=useRouter()
let userStore=useUserStore()
let loginForm = reactive({username:'',password:''})
let loading = ref(false)
let loginForms=ref()
let $route=useRoute()
const rules  = {
    username:[
        {required:true,min:5,mix:10,message:'账号长度至少六位',trigger:'change'}
    ],
    password:[
        {required:true,min:6,mix:15,message:'密码长度至少六位',trigger:'change'}
    ]
}
const login=async()=>{
    await loginForms.value.validate()

    loading.value=true
    try{
        await userStore.userLogin(loginForm)
        let redirect:any=$route.query.redirect
        $router.push({path:redirect||'/'})
        ElNotification({
            type:'success',
            message:'登入成功',
            title:`HI,${getTime()}好！`
        })
        loading.value=false
    }catch(error){
        loading.value=false
            ElNotification({
            type:'error',
            message:(error as Error).message
        })
    }
    
}

</script>

<style scoped>
.login_container{
    width: 100%;
    height: 100vh;
    background: url('@/assets/images/background.jpg') no-repeat;
    background-size: cover;
}
.login_form{
    position: relative;
    width: 80%;
    top: 30vh;
    background: url('@/assets/images/login_form.png') no-repeat;
    background-size: cover;
    padding: 40px;
    h1{
        color: white;
        font-size: 40px;
    }
    h2{
        font-size: 20px;
        color: white;
        margin: 20px 0;
    }
    .login_btn{
        width: 100%;
    }
}
</style>