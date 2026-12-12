<template>
  <template v-if="user">
    <van-cell
        title="昵称"
        is-link
        :value="user.username || '未设置'"
        @click="toEdit('username', '昵称', user.username || '')"
    />
    <van-cell title="账号" :value="user.userAccount" />
    <van-cell title="头像" is-link @click="toEdit('avatarUrl', '头像地址', user.avatarUrl || '')">
      <img v-if="user.avatarUrl" style="height: 48px; border-radius: 4px" :src="user.avatarUrl" alt="avatar"/>
      <span v-else>未设置</span>
    </van-cell>
    <van-cell
        title="性别"
        is-link
        :value="genderText"
        @click="toEdit('gender', '性别(0男/1女)', String(user.gender ?? ''))"
    />
    <van-cell
        title="电话"
        is-link
        :value="user.phone || '未设置'"
        @click="toEdit('phone', '电话', user.phone || '')"
    />
    <van-cell
        title="邮箱"
        is-link
        :value="user.email || '未设置'"
        @click="toEdit('email', '邮箱', user.email || '')"
    />
    <van-cell
        title="标签"
        is-link
        :value="tagsText"
        @click="toEdit('tags', '标签(JSON数组)', tagsRaw)"
    />
    <van-cell title="星球编号" :value="user.planetCode" />
    <van-cell title="注册时间" :value="user.createTime" />
  </template>
  <van-empty v-else description="请先登录" />
</template>

<script setup lang="ts">
import {computed, onMounted, ref} from "vue";
import {useRouter} from "vue-router";
import {getCurrentUser} from "../services/user";

const user = ref<any>();
const router = useRouter();

const genderText = computed(() => {
  if (user.value?.gender === 1) return '女';
  if (user.value?.gender === 0) return '男';
  return '未设置';
});

const tagsRaw = computed(() => {
  if (!user.value?.tags) return '[]';
  return typeof user.value.tags === 'string' ? user.value.tags : JSON.stringify(user.value.tags);
});

const tagsText = computed(() => {
  try {
    const tags = typeof user.value?.tags === 'string'
        ? JSON.parse(user.value.tags || '[]')
        : (user.value?.tags || []);
    return Array.isArray(tags) && tags.length ? tags.join('、') : '未设置';
  } catch {
    return '未设置';
  }
});

onMounted(async () => {
  user.value = await getCurrentUser();
});

const toEdit = (editKey: string, editName: string, currentValue: string) => {
  router.push({
    path: '/user/edit',
    query: {editKey, editName, currentValue},
  });
};
</script>
