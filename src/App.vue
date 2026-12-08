<script setup lang="ts">
import { watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ROLE } from './config/constant';
import manage from './router/dynamicRoute';

const router = useRouter();
const route = useRoute();

watch(route, async (newVal) => {
  const role = localStorage.getItem(ROLE);
  if (role && role === 'admin') {
    router.addRoute('Layout', manage);
    // 在动态路由页面刷新时，matched数组为空
    if (!newVal.matched.length && newVal.fullPath === manage.path) {
      await router.replace(manage.path);
    }
  }
});
</script>

<template>
  <router-view v-slot="{ Component }">
    <Transition name="fade" mode="out-in">
      <component :is="Component" />
    </Transition>
  </router-view>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.2s ease;
}

.fade-enter-form,
.fade-leave- {
  opacity: 0;
}
</style>
