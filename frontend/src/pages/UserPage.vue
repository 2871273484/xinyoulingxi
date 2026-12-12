<template>
  <van-loading v-if="loading" style="display:flex;justify-content:center;padding:48px 0" vertical>
    加载中
  </van-loading>
  <div v-else-if="user" class="user-page">
    <van-cell-group inset>
      <van-cell title="昵称" :value="user.username || '未设置'" />
      <van-cell title="账号" :value="user.userAccount" />
      <van-cell title="星球编号" :value="user.planetCode" />
      <van-cell title="性别" :value="genderText" />
    </van-cell-group>

    <van-cell-group inset style="margin-top: 12px">
      <van-cell title="修改信息" is-link to="/user/update" />
      <van-cell title="我创建的队伍" is-link to="/user/team/create" />
      <van-cell title="我加入的队伍" is-link to="/user/team/join" />
    </van-cell-group>

    <div style="margin: 24px 16px">
      <van-button round block type="danger" plain :loading="logoutLoading" @click="onLogout">
        退出登录
      </van-button>
    </div>
  </div>
  <van-empty v-else description="请先登录">
    <van-button round type="primary" style="width: 160px" to="/user/login">
      去登录
    </van-button>
  </van-empty>
</template>

<script setup lang="ts">
import {computed, onMounted, ref} from "vue";
import {useRouter} from "vue-router";
import {Toast} from "vant";
import {getCurrentUser, userLogout} from "../services/user";

const router = useRouter();
const user = ref<any>();
const loading = ref(true);
const logoutLoading = ref(false);

const genderText = computed(() => {
  if (user.value?.gender === 1) return '女';
  if (user.value?.gender === 0) return '男';
  return '未设置';
});

onMounted(async () => {
  loading.value = true;
  try {
    user.value = await getCurrentUser();
  } finally {
    loading.value = false;
  }
});

const onLogout = async () => {
  logoutLoading.value = true;
  try {
    const res = await userLogout();
    if (res?.code === 0) {
      Toast.success('已退出');
      user.value = null;
      await router.replace('/user/login');
    } else {
      Toast.fail(res?.description || '退出失败');
    }
  } catch (e) {
    Toast.fail('退出失败');
  } finally {
    logoutLoading.value = false;
  }
};
</script>
