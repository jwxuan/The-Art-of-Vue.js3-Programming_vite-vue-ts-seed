<script setup lang="ts">
import { getList } from '@/api/user';

getList({ id: 2 });
</script>

<template>
  <div>我是登录页</div>
</template>

<style lang="scss">
body {
  color: $text-color;
}
</style>
