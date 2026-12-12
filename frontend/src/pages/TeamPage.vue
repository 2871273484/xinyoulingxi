<template>
  <div id="teamPage">
    <van-search v-model="searchText" placeholder="搜索队伍" @search="onSearch"/>
    <van-tabs v-model:active="active" @change="onTabChange">
      <van-tab title="公开" name="public"/>
      <van-tab title="加密" name="private"/>
    </van-tabs>
    <div style="margin-bottom: 16px"/>
    <van-button class="add-button" type="primary" icon="plus" @click="toAddTeam"/>
    <team-card-list :teamList="teamList" @change="reload"/>
    <van-empty v-if="!loading && teamList?.length < 1" description="暂无队伍"/>
  </div>
</template>

<script setup lang="ts">
import {useRouter} from "vue-router";
import TeamCardList from "../components/TeamCardList.vue";
import {onMounted, ref} from "vue";
import {Toast} from "vant";
import {listTeams} from "../services/team";

const active = ref('public');
const router = useRouter();
const searchText = ref('');
const teamList = ref([]);
const loading = ref(false);
const currentStatus = ref(0);

const onTabChange = (name: string) => {
  currentStatus.value = name === 'public' ? 0 : 2;
  listTeam(searchText.value, currentStatus.value);
};

const toAddTeam = () => {
  router.push({path: '/team/add'});
};

const listTeam = async (val = '', status = 0) => {
  loading.value = true;
  try {
    const res = await listTeams({
      searchText: val,
      pageNum: 1,
      status,
    });
    if (res?.code === 0) {
      teamList.value = res.data || [];
    } else {
      Toast.fail(res?.description || '加载队伍失败');
    }
  } catch (e) {
    Toast.fail('加载队伍失败，请刷新重试');
  } finally {
    loading.value = false;
  }
};

const reload = () => listTeam(searchText.value, currentStatus.value);

onMounted(() => {
  listTeam();
});

const onSearch = (val: string) => {
  listTeam(val, currentStatus.value);
};
</script>
