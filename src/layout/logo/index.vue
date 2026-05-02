<template>
    <div class="logo">
        <img src="../../../public/logo.png" alt="">
        <p style="white-space: nowrap">{{ setting.title }}</p>
    </div>
</template>

<script setup lang="ts">
import setting from '@/setting';
</script>
<script  lang="ts">
export default{
    name:"Logo"
}
</script>
<style scoped lang="scss"> 
.logo {
  width: 100%;
  height: $base-menu-logo-height;
  color: white;
  display: flex;
  align-items: center;
  padding: 10px;
  img {
    width: 40px;
    height: 40px;
  }

  p {
    font-size: $base-login-title-fontSize;
    margin-left: 10px;
  }
}
</style>