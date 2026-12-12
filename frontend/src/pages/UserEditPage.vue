<template>
  <van-form @submit="onSubmit">
    <van-field
        v-model="editUser.currentValue"
        :name="String(editUser.editKey)"
        :label="String(editUser.editName)"
        :placeholder="`请输入${editUser.editName}`"
        :type="editUser.editKey === 'tags' ? 'textarea' : 'text'"
        rows="3"
        autosize
    />
    <div style="margin: 16px;">
      <van-button round block type="primary" native-type="submit" :loading="loading">
        提交
      </van-button>
    </div>
  </van-form>
</template>

<script setup lang="ts">
import {useRoute, useRouter} from "vue-router";
import {ref} from "vue";
import {Toast} from "vant";
import {getCurrentUser, updateUser} from "../services/user";

const route = useRoute();
const router = useRouter();
const loading = ref(false);

const editUser = ref({
  editKey: route.query.editKey as string,
  currentValue: (route.query.currentValue as string) ?? '',
  editName: route.query.editName as string,
});

const onSubmit = async () => {
  const currentUser = await getCurrentUser();
  if (!currentUser) {
    Toast.fail('用户未登录');
    return;
  }

  let value: any = editUser.value.currentValue;
  if (editUser.value.editKey === 'gender') {
    value = Number(value);
    if (Number.isNaN(value)) {
      Toast.fail('性别请填 0（男）或 1（女）');
      return;
    }
  }
  if (editUser.value.editKey === 'tags') {
    try {
      const parsed = JSON.parse(value);
      if (!Array.isArray(parsed)) {
        Toast.fail('标签需为 JSON 数组，如 ["Java","前端"]');
        return;
      }
      value = JSON.stringify(parsed);
    } catch {
      Toast.fail('标签格式错误，示例 ["Java","前端"]');
      return;
    }
  }

  loading.value = true;
  try {
    const res = await updateUser({
      id: currentUser.id,
      [editUser.value.editKey]: value,
    });
    if (res.code === 0 && res.data > 0) {
      Toast.success('修改成功');
      router.back();
    } else {
      Toast.fail(res?.description || '修改失败');
    }
  } catch (e) {
    Toast.fail('修改失败');
  } finally {
    loading.value = false;
  }
};
</script>
