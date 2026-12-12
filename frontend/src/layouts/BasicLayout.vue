<template>
  <van-nav-bar
      v-if="showNav"
      :title="title"
      :left-arrow="showBack"
      @click-left="onClickLeft"
      @click-right="onClickRight"
  >
    <template #right>
      <van-icon name="search" size="18"/>
    </template>
  </van-nav-bar>
  <div id="content" :class="{ 'no-tabbar': !showTabbar }">
    <router-view/>
  </div>
  <van-tabbar v-if="showTabbar" route>
    <van-tabbar-item to="/" icon="home-o" name="index">主页</van-tabbar-item>
    <van-tabbar-item to="/team" icon="friends-o" name="team">队伍</van-tabbar-item>
    <van-tabbar-item to="/user" icon="user-o" name="user">个人</van-tabbar-item>
  </van-tabbar>
</template>

<script setup lang="ts">
import {useRouter} from "vue-router";
import {computed, ref} from "vue";
import routes from "../config/route";

const router = useRouter();
const DEFAULT_TITLE = '伙伴匹配';
const title = ref(DEFAULT_TITLE);
const currentPath = ref(router.currentRoute.value.path);

const AUTH_PATHS = ['/user/login', '/user/register'];

const showTabbar = computed(() => !AUTH_PATHS.includes(currentPath.value));
const showNav = computed(() => true);
const showBack = computed(() => currentPath.value !== '/');

router.afterEach((to) => {
  currentPath.value = to.path;
  const route = routes.find((r) => to.path === r.path);
  title.value = route?.title ?? DEFAULT_TITLE;
});

const onClickLeft = () => {
  if (window.history.length > 1) {
    router.back();
  } else {
    router.push('/');
  }
};

const onClickRight = () => {
  router.push('/search');
};
</script>

<style scoped>
#content {
  padding-bottom: 50px;
  min-height: calc(100vh - 96px);
}

#content.no-tabbar {
  padding-bottom: 16px;
}
</style>
