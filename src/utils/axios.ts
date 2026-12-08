import axios from 'axios';
//新增
import { CODE_LOGGED_OTHER, CODE_RELOGIN } from '@/config/returnCodeMap';
import { ACCESS_TOKEN, AUTH } from '@/config/constant';
import router from '@/router';

/*
 * 创建实例
 * 与后端服务通信
 */
const HttpClient = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

/**
 * 请求拦截器
 * 功能：配置请求头
 */
//修改
HttpClient.interceptors.request.use(
  (config) => {
    const { headers } = config;
    const tk = localStorage.getItem(ACCESS_TOKEN);
    tk &&
      Object.assign(headers, {
        [AUTH]: tk,
      });
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

/**
 * 响应拦截器
 * 功能：处理异常
 */
//修改
HttpClient.interceptors.response.use(
  (res) => {
    const { data } = res;
    if (data.code === CODE_RELOGIN || data.code === CODE_LOGGED_OTHER) {
      router.push('/login');
      //清除动态路由缓存
      location.reload();
    }
    return res;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default HttpClient;
