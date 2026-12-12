<template>
  <van-cell center title="心动模式">
    <template #right-icon>
      <van-switch v-model="isMatchMode" size="24"/>
    </template>
  </van-cell>
  <van-notice-bar
      v-if="isMatchMode"
      left-icon="info-o"
      text="心动模式会按标签相似度推荐伙伴"
  />
  <user-card-list :user-list="userList" :loading="loading"/>
  <van-empty v-if="!loading && (!userList || userList.length < 1)" description="暂无推荐，先去完善标签吧"/>
</template>

<script setup lang="ts">
import {ref, watchEffect} from 'vue';
import myAxios from "../plugins/myAxios";
import {Toast} from "vant";
import UserCardList from "../components/UserCardList.vue";
import {UserType} from "../models/user";

const isMatchMode = ref(false);
const userList = ref<any[]>([]);
const loading = ref(true);

const normalizeTags = (list: UserType[]) => {
  list.forEach((user: any) => {
    if (typeof user.tags === 'string') {
      try {
        user.tags = JSON.parse(user.tags);
      } catch {
        user.tags = [];
      }
    }
  });
  return list;
};

const loadData = async () => {
  loading.value = true;
  try {
    let userListData: any[] | undefined;
    if (isMatchMode.value) {
      const response = await myAxios.get('/user/match', {params: {num: 10}});
      if (response?.code !== 0) {
        Toast.fail(response?.description || response?.message || '匹配失败');
        userList.value = [];
        return;
      }
      userListData = response?.data;
    } else {
      const response = await myAxios.get('/user/recommend', {
        params: {pageSize: 8, pageNum: 1},
      });
      if (response?.code !== 0) {
        Toast.fail(response?.description || response?.message || '加载失败');
        userList.value = [];
        return;
      }
      userListData = response?.data?.records;
    }
    if (userListData) {
      userList.value = normalizeTags(userListData);
    } else {
      userList.value = [];
    }
  } catch (error) {
    console.error('load users error', error);
    Toast.fail('请求失败');
  } finally {
    loading.value = false;
  }
};

watchEffect(() => {
  loadData();
});
</script>
