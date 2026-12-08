const routes = [
  { path: '/login', component: () => import('@/pages/Login.vue') },
  { path: '/home', component: () => import('@/pages/Home.vue') },
];

export default routes;
