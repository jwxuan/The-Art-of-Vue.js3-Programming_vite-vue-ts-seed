const routes = [
  { path: '/', redirect: '/home' },
  { path: '/login', component: () => import('@/pages/Login.vue') },
  {
    path: '/layout',
    name: 'Layout',
    component: () => import('@/Layout.vue'),
    children: [
      {
        path: '/home',
        name: 'Home',
        component: () => import('@/pages/Home.vue'),
        meta: {
          btnPermissions: ['admin', 'visitor'],
        },
      },
      {
        path: '/about',
        name: 'About',
        component: () => import('@/pages/About.vue'),
        meta: {
          btnPermissions: ['admin'],
        },
      },
    ],
  },
];

export default routes;
