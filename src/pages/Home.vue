<script setup lang="ts">
import { ref } from 'vue';

import { getData } from '@/api/login';

const id = ref(0);

const submit = () => {
  getData().then((res) => {
    id.value = res.data.data.id;
  });
};
</script>

<template>
  <div class="home">
    Home页面
    {{ id }}
    <button @click="submit">提交</button>
  </div>
</template>
