<template>
  <van-form @submit="onSubmit">
    <van-cell-group inset>
      <van-field
          v-model="form.userAccount"
          name="userAccount"
          label="账号"
          placeholder="至少 4 位"
          :rules="[{ required: true, message: '请填写账号' }]"
      />
      <van-field
          v-model="form.userPassword"
          type="password"
          name="userPassword"
          label="密码"
          placeholder="至少 8 位"
          :rules="[{ required: true, message: '请填写密码' }]"
      />
      <van-field
          v-model="form.checkPassword"
          type="password"
          name="checkPassword"
          label="确认密码"
          placeholder="再次输入密码"
          :rules="[{ required: true, message: '请确认密码' }]"
      />
      <van-field
          v-model="form.planetCode"
          name="planetCode"
          label="星球编号"
          placeholder="例如 1234"
          :rules="[{ required: true, message: '请填写星球编号' }]"
      />
    </van-cell-group>
    <div style="margin: 16px;">
      <van-button round block type="primary" native-type="submit" :loading="loading">
        注册
      </van-button>
      <van-button round block plain style="margin-top: 12px" @click="goLogin">
        已有账号，去登录
      </van-button>
    </div>
  </van-form>
</template>

<script setup lang="ts">
import {reactive, ref} from "vue";
import {useRouter} from "vue-router";
import {Toast} from "vant";
import {userRegister} from "../services/user";

const router = useRouter();
const loading = ref(false);
const form = reactive({
  userAccount: '',
  userPassword: '',
  checkPassword: '',
  planetCode: '',
});

const goLogin = () => {
  router.replace('/user/login');
};

const onSubmit = async () => {
  if (form.userPassword !== form.checkPassword) {
    Toast.fail('两次密码不一致');
    return;
  }
  loading.value = true;
  try {
    const res = await userRegister({...form});
    if (res?.code === 0 && res.data) {
      Toast.success('注册成功，请登录');
      router.replace('/user/login');
    } else {
      Toast.fail(res?.description || res?.message || '注册失败');
    }
  } catch (e) {
    Toast.fail('注册失败');
  } finally {
    loading.value = false;
  }
};
</script>
