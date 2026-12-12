<template>
  <div id="teamCardList">
    <van-card
        v-for="team in props.teamList"
        :key="team.id"
        :thumb="ikun"
        :desc="team.description"
        :title="`${team.name}`"
    >
      <template #tags>
        <van-tag plain type="danger" style="margin-right: 8px; margin-top: 8px">
          {{ teamStatusEnum[team.status] }}
        </van-tag>
        <van-tag v-if="team.hasJoin" plain type="primary" style="margin-right: 8px; margin-top: 8px">
          已加入
        </van-tag>
      </template>
      <template #bottom>
        <div>{{ `队伍人数: ${team.hasJoinNum ?? 0}/${team.maxNum}` }}</div>
        <div v-if="team.expireTime">{{ '过期时间: ' + team.expireTime }}</div>
        <div>{{ '创建时间: ' + team.createTime }}</div>
      </template>
      <template #footer>
        <van-button
            size="small"
            type="primary"
            v-if="team.userId !== currentUser?.id && !team.hasJoin"
            plain
            @click="preJoinTeam(team)"
        >
          加入队伍
        </van-button>
        <van-button
            v-if="team.userId === currentUser?.id"
            size="small"
            plain
            @click="doUpdateTeam(team.id)"
        >
          更新队伍
        </van-button>
        <van-button
            v-if="team.userId !== currentUser?.id && team.hasJoin"
            size="small"
            plain
            @click="doQuitTeam(team.id)"
        >
          退出队伍
        </van-button>
        <van-button
            v-if="team.userId === currentUser?.id"
            size="small"
            type="danger"
            plain
            @click="doDeleteTeam(team.id)"
        >
          解散队伍
        </van-button>
      </template>
    </van-card>

    <van-dialog
        v-model:show="showPasswordDialog"
        title="请输入密码"
        show-cancel-button
        @confirm="doJoinTeam"
        @cancel="doJoinCancel"
    >
      <van-field v-model="password" type="password" placeholder="请输入密码"/>
    </van-dialog>
  </div>
</template>

<script setup lang="ts">
import {TeamType} from "../models/team";
import {teamStatusEnum} from "../constants/team";
import ikun from '../assets/ikun.png';
import {Toast, Dialog} from "vant";
import {onMounted, ref} from "vue";
import {getCurrentUser} from "../services/user";
import {deleteTeam, joinTeam, quitTeam} from "../services/team";
import {useRouter} from "vue-router";

interface TeamCardListProps {
  teamList: TeamType[];
}

const props = withDefaults(defineProps<TeamCardListProps>(), {
  // @ts-ignore
  teamList: [] as TeamType[],
});

const emit = defineEmits<{
  (e: 'change'): void
}>();

const showPasswordDialog = ref(false);
const password = ref('');
const joinTeamId = ref(0);
const currentUser = ref<any>();
const router = useRouter();

onMounted(async () => {
  currentUser.value = await getCurrentUser();
});

const preJoinTeam = (team: TeamType) => {
  joinTeamId.value = team.id;
  if (team.status === 0) {
    doJoinTeam();
  } else {
    showPasswordDialog.value = true;
  }
};

const doJoinCancel = () => {
  joinTeamId.value = 0;
  password.value = '';
};

const doJoinTeam = async () => {
  if (!joinTeamId.value) {
    return;
  }
  const res = await joinTeam(joinTeamId.value, password.value);
  if (res?.code === 0) {
    Toast.success('加入成功');
    doJoinCancel();
    emit('change');
  } else {
    Toast.fail('加入失败' + (res.description ? `，${res.description}` : ''));
  }
};

const doUpdateTeam = (id: number) => {
  router.push({
    path: '/team/update',
    query: {id},
  });
};

const doQuitTeam = async (id: number) => {
  try {
    await Dialog.confirm({title: '确认退出', message: '确定退出该队伍吗？'});
  } catch {
    return;
  }
  const res = await quitTeam(id);
  if (res?.code === 0) {
    Toast.success('已退出');
    emit('change');
  } else {
    Toast.fail('操作失败' + (res.description ? `，${res.description}` : ''));
  }
};

const doDeleteTeam = async (id: number) => {
  try {
    await Dialog.confirm({title: '确认解散', message: '解散后不可恢复，确定吗？'});
  } catch {
    return;
  }
  const res = await deleteTeam(id);
  if (res?.code === 0) {
    Toast.success('已解散');
    emit('change');
  } else {
    Toast.fail('操作失败' + (res.description ? `，${res.description}` : ''));
  }
};
</script>

<style scoped>
#teamCardList :deep(.van-image__img) {
  height: 128px;
  object-fit: unset;
}
</style>
