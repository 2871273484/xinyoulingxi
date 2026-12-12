<template>
  <div id="teamPage">
    <van-search v-model="searchText" placeholder="搜索队伍" @search="onSearch"/>
    <team-card-list :teamList="teamList" @change="reload"/>
    <van-empty v-if="!loading && teamList?.length < 1" description="还没加入任何队伍"/>
  </div>
</template>

<script setup lang="ts">
import TeamCardList from "../components/TeamCardList.vue";
import {onMounted, ref} from "vue";
import {Toast} from "vant";
import {listMyJoinTeams} from "../services/team";

const searchText = ref('');
const teamList = ref([]);
const loading = ref(false);

const listTeam = async (val = '') => {
  loading.value = true;
  try {
    const res = await listMyJoinTeams({
      searchText: val,
      pageNum: 1,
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

const reload = () => listTeam(searchText.value);

onMounted(() => {
  listTeam();
});

const onSearch = (val: string) => {
  listTeam(val);
};
</script>
