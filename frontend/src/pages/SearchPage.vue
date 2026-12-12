<template>
  <form action="/">
    <van-search
        v-model="searchText"
        show-action
        placeholder="请输入要搜索的标签"
        @search="onSearch"
        @cancel="onCancel"
    />
  </form>
  <van-divider content-position="left">已选标签</van-divider>
  <div v-if="activeIds.length === 0" style="padding: 0 16px; color: #969799">请选择标签</div>
  <van-row gutter="16" style="padding: 0 16px">
    <van-col v-for="tag in activeIds" :key="tag">
      <van-tag closeable size="medium" type="primary" @close="doClose(tag)">
        {{ tag }}
      </van-tag>
    </van-col>
  </van-row>
  <van-divider content-position="left">选择标签</van-divider>
  <van-tree-select
      v-model:active-id="activeIds"
      v-model:main-active-index="activeIndex"
      :items="tagList"
  />
  <div style="padding: 12px">
    <van-button block type="primary" round :disabled="activeIds.length === 0" @click="doSearchResult">
      搜索伙伴
    </van-button>
  </div>
</template>

<script setup lang="ts">
import {ref} from 'vue';
import {useRouter} from "vue-router";
import {originTagList} from "../constants/tags";
import {Toast} from "vant";

const router = useRouter();
const searchText = ref('');
const tagList = ref(JSON.parse(JSON.stringify(originTagList)));
const activeIds = ref<string[]>([]);
const activeIndex = ref(0);

const onSearch = () => {
  tagList.value = originTagList.map(parentTag => {
    const tempParentTag = {...parentTag};
    tempParentTag.children = parentTag.children.filter(item =>
        item.text.includes(searchText.value)
    );
    return tempParentTag;
  });
};

const onCancel = () => {
  searchText.value = '';
  tagList.value = JSON.parse(JSON.stringify(originTagList));
};

const doClose = (tag: string) => {
  activeIds.value = activeIds.value.filter(item => item !== tag);
};

const doSearchResult = () => {
  if (!activeIds.value.length) {
    Toast('请先选择标签');
    return;
  }
  router.push({
    path: '/user/list',
    query: {tags: activeIds.value},
  });
};
</script>
