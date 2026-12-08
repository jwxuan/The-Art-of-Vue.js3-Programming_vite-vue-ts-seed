import { createApp } from 'vue';
import App from './App.vue';
import router from './router/index';
import store from './store';
import { has } from './utils/auth.ts';
import 'element-plus/dist/index.css';

const app = createApp(App);

app.directive('has', {
  mounted(el) {
    // 获取页面按钮权限
    if (router.currentRoute.value.meta?.btnPermissions) {
      const btnPermissionsArr = router.currentRoute.value.meta.btnPermissions as string[];
      if (!has(btnPermissionsArr)) {
        if (el.parentNode) {
          el.parentNode.removeChild(el);
        }
      }
    }
  },
});

app.use(router).use(store).mount('#app');
