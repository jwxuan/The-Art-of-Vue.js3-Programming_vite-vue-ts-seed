import { ROLE } from '@/config/constant';

// 权限检查方法
export function has(value: string[]) {
  let isExist = false;
  // 获取用户按钮权限
  const role = localStorage.getItem(ROLE);

  if (role === undefined || role === null) {
    return false;
  }

  if (value.includes(role)) {
    isExist = true;
  }
  return isExist;
}
