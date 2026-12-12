<template>
  <van-form @submit="onSubmit">
    <van-cell-group inset>
      <van-field
          v-model="userAccount"
          name="userAccount"
          label="账号"
          placeholder="请输入账号"
          :rules="[{ required: true, message: '请填写账号' }]"
      />
      <van-field
          v-model="userPassword"
          type="password"
          name="userPassword"
          label="密码"
          placeholder="请输入密码"
          :rules="[{ required: true, message: '请填写密码' }]"
      />
    </van-cell-group>
    <div style="margin: 16px;">
      <van-button round block type="primary" native-type="submit" :loading="loading">
        登录
      </van-button>
      <van-button round block plain style="margin-top: 12px" @click="goRegister">
        没有账号？去注册
      </van-button>
    </div>
  </van-form>
</template>

<script setup lang="ts">
import {useRoute, useRouter} from "vue-router";
import {ref} from "vue";
import {Toast} from "vant";
import {userLogin} from "../services/user";

const router = useRouter();
const route = useRoute();

const userAccount = ref('');
const userPassword = ref('');
const loading = ref(false);

const goRegister = () => {
  router.push('/user/register');
};

const onSubmit = async () => {
  loading.value = true;
  try {
    const res = await userLogin(userAccount.value, userPassword.value);
    if (res.code === 0 && res.data) {
      Toast.success('登录成功');
      const redirectUrl = (route.query?.redirect as string) || '/';
      // 同源相对路径才用 router，避免外链注入
      if (redirectUrl.startsWith('/') && !redirectUrl.startsWith('//')) {
        await router.replace(redirectUrl);
      } else {
        await router.replace('/');
      }
    } else {
      Toast.fail(res?.description || res?.message || '登录失败');
    }
  } catch (e) {
    Toast.fail('登录失败');
  } finally {
    loading.value = false;
  }
};
</script>
