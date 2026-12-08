<script setup lang="ts">
import { reactive } from 'vue';
import { useRouter } from 'vue-router';
import { getLogin } from '@/api/login';
import { ElButton, ElForm, ElFormItem, ElInput } from 'element-plus';
import { ACCESS_TOKEN, ROLE, MENUS } from '@/config/constant';

const router = useRouter();
const user = reactive({
  name: '',
  password: '',
});
const submit = () => {
  getLogin(user).then((res) => {
    localStorage.setItem(ACCESS_TOKEN, res.data.accessToken);
    localStorage.setItem(ROLE, res.data.role);
    localStorage.setItem(MENUS, JSON.stringify(res.data.menus));
    router.push('/home');
  });
};
</script>

<template>
  <div>
    <div style="height: 100px; margin-top: 60px; text-align: center">管理系统</div>
    <div style="width: 40%; margin: 0 auto">
      <ElForm v-model="user">
        <ElFormItem label="姓名">
          <ElInput v-model="user.name" placeholder="请输入姓名" clearable />
        </ElFormItem>
        <ElFormItem label="密码">
          <ElInput v-model="user.password" placeholder="请输入密码" show-password />
        </ElFormItem>
        <ElFormItem>
          <ElButton type="primary" @click="submit" style="margin: 0 auto">提交</ElButton>
        </ElFormItem>
      </ElForm>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
