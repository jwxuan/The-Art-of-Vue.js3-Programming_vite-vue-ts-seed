import HttpClient from '@/utils/axios';

/* 登录接口 */
export const getLogin = (params: { name: string }) => {
  return HttpClient.get('/login', { params: params });
};

/* 获取应用数据接口 */
export const getData = () => {
  return HttpClient.get('/getData');
};
