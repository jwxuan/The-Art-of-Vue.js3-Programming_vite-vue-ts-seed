import { createRouter, createWebHistory } from 'vue-router';
import routes from './routes';
import { ACCESS_TOKEN, ROLE, MENUS } from '@/config/constant';

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to) => {
  if (to.path === '/login') {
    // 在登录页清除存储信息
    localStorage.removeItem(ACCESS_TOKEN);
    localStorage.removeItem(ROLE);
    localStorage.removeItem(MENUS);
  }
  const token = localStorage.getItem(ACCESS_TOKEN);
  const menus = localStorage.getItem(MENUS);
  // 没有token或menus，则重定向到登录页
  if ((!token || !menus) && to.path !== '/login') {
    return '/login';
  }
  return undefined;
});

export default router;
