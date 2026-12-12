<template>
  <user-card-list :user-list="userList" :loading="loading"/>
  <van-empty v-if="!loading && (!userList || userList.length < 1)" description="搜索结果为空"/>
</template>

<script setup lang="ts">
import {onMounted, ref} from 'vue';
import {useRoute} from "vue-router";
import myAxios from "../plugins/myAxios";
import {Toast} from "vant";
import qs from 'qs';
import UserCardList from "../components/UserCardList.vue";

const route = useRoute();
const {tags} = route.query;
const userList = ref<any[]>([]);
const loading = ref(true);

onMounted(async () => {
  loading.value = true;
  try {
    const response = await myAxios.get('/user/search/tags', {
      params: {tagNameList: tags},
      paramsSerializer: params => qs.stringify(params, {indices: false}),
    });
    const userListData = response?.data;
    if (userListData) {
      userListData.forEach((user: any) => {
        if (typeof user.tags === 'string') {
          try {
            user.tags = JSON.parse(user.tags);
          } catch {
            user.tags = [];
          }
        }
      });
      userList.value = userListData;
    }
  } catch (error) {
    console.error('/user/search/tags error', error);
    Toast.fail('请求失败');
  } finally {
    loading.value = false;
  }
});
</script>
