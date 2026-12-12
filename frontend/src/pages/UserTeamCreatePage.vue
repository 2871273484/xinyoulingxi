<template>
  <div id="teamPage">
    <van-search v-model="searchText" placeholder="搜索队伍" @search="onSearch"/>
    <div style="padding: 0 16px 12px">
      <van-button type="primary" block round @click="doCreateTeam">创建队伍</van-button>
    </div>
    <team-card-list :teamList="teamList" @change="reload"/>
    <van-empty v-if="!loading && teamList?.length < 1" description="还没创建过队伍"/>
  </div>
</template>

<script setup lang="ts">
import {useRouter} from "vue-router";
import TeamCardList from "../components/TeamCardList.vue";
import {onMounted, ref} from "vue";
import {Toast} from "vant";
import {listMyCreateTeams} from "../services/team";

const router = useRouter();
const searchText = ref('');
const teamList = ref([]);
const loading = ref(false);

const doCreateTeam = () => {
  router.push({path: '/team/add'});
};

const listTeam = async (val = '') => {
  loading.value = true;
  try {
    const res = await listMyCreateTeams({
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
