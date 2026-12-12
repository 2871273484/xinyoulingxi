<template>
  <template v-if="props.loading">
    <van-skeleton title avatar :row="3" v-for="i in 3" :key="i"/>
  </template>
  <template v-else>
    <van-card
        v-for="user in props.userList"
        :key="user.id"
        :desc="user.profile || '这个人很懒，什么都没写'"
        :title="`${user.username || '未命名'}（${user.planetCode || '-'}）`"
        :thumb="user.avatarUrl || defaultAvatar"
    >
      <template #tags>
        <van-tag
            plain
            type="danger"
            v-for="tag in (user.tags || [])"
            :key="tag"
            style="margin-right: 8px; margin-top: 8px"
        >
          {{ tag }}
        </van-tag>
      </template>
      <template #footer>
        <van-button size="mini" type="primary" plain @click="onContact(user)">
          联系我
        </van-button>
      </template>
    </van-card>
  </template>
</template>

<script setup lang="ts">
import {UserType} from "../models/user";
import {Toast} from "vant";

interface UserCardListProps {
  loading?: boolean;
  userList: UserType[];
}

const props = withDefaults(defineProps<UserCardListProps>(), {
  loading: false,
  // @ts-ignore
  userList: [] as UserType[],
});

const defaultAvatar = 'https://picsum.photos/seed/partner/200';

const onContact = (user: UserType) => {
  if (user.phone || user.email) {
    Toast(`电话: ${user.phone || '无'} / 邮箱: ${user.email || '无'}`);
  } else {
    Toast('对方暂未留下联系方式');
  }
};
</script>
