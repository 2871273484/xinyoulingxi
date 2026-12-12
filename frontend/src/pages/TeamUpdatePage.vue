<template>
  <div id="teamUpdatePage">
    <van-form @submit="onSubmit">
      <van-cell-group inset>
        <van-field
            v-model="form.name"
            name="name"
            label="队伍名"
            placeholder="请输入队伍名"
            :rules="[{ required: true, message: '请输入队伍名' }]"
        />
        <van-field
            v-model="form.description"
            rows="4"
            autosize
            label="队伍描述"
            type="textarea"
            placeholder="请输入队伍描述"
        />
        <van-field
            is-link
            readonly
            name="datetimePicker"
            label="过期时间"
            :placeholder="expireTimeText"
            @click="showPicker = true"
        />
        <van-popup v-model:show="showPicker" position="bottom">
          <van-datetime-picker
              v-model="pickerDate"
              type="datetime"
              title="请选择过期时间"
              :min-date="minDate"
              @confirm="onConfirmExpire"
              @cancel="showPicker = false"
          />
        </van-popup>
        <van-field name="radio" label="队伍状态">
          <template #input>
            <van-radio-group v-model="form.status" direction="horizontal">
              <van-radio :name="0">公开</van-radio>
              <van-radio :name="1">私有</van-radio>
              <van-radio :name="2">加密</van-radio>
            </van-radio-group>
          </template>
        </van-field>
        <van-field
            v-if="Number(form.status) === 2"
            v-model="form.password"
            type="password"
            name="password"
            label="密码"
            placeholder="请输入队伍密码"
            :rules="[{ required: true, message: '请填写密码' }]"
        />
      </van-cell-group>
      <div style="margin: 16px;">
        <van-button round block type="primary" native-type="submit" :loading="loading">
          提交
        </van-button>
      </div>
    </van-form>
  </div>
</template>

<script setup lang="ts">
import {useRoute, useRouter} from "vue-router";
import {computed, onMounted, ref} from "vue";
import {Toast} from "vant";
import {getTeamById, updateTeam} from "../services/team";

const router = useRouter();
const route = useRoute();
const showPicker = ref(false);
const loading = ref(false);
const minDate = new Date();
const pickerDate = ref(new Date());
const id = route.query.id;

const form = ref<any>({
  id: undefined,
  name: '',
  description: '',
  expireTime: '',
  password: '',
  status: 0,
});

const expireTimeText = computed(() => form.value.expireTime || '点击选择过期时间');

const formatDate = (date: Date) => {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
};

const onConfirmExpire = (value: Date) => {
  form.value.expireTime = formatDate(value);
  showPicker.value = false;
};

onMounted(async () => {
  if (!id || Number(id) <= 0) {
    Toast.fail('队伍不存在');
    return;
  }
  const res = await getTeamById(String(id));
  if (res?.code === 0) {
    form.value = {
      ...res.data,
      status: Number(res.data.status ?? 0),
      password: '',
    };
    if (res.data.expireTime) {
      pickerDate.value = new Date(res.data.expireTime);
    }
  } else {
    Toast.fail(res?.description || '加载队伍失败');
  }
});

const onSubmit = async () => {
  loading.value = true;
  try {
    const postData = {
      id: form.value.id,
      name: form.value.name,
      description: form.value.description,
      expireTime: form.value.expireTime,
      status: Number(form.value.status),
      password: form.value.password || undefined,
    };
    const res = await updateTeam(postData);
    if (res?.code === 0 && res.data) {
      Toast.success('更新成功');
      await router.replace('/team');
    } else {
      Toast.fail(res?.description || '更新失败');
    }
  } catch (e) {
    Toast.fail('更新失败');
  } finally {
    loading.value = false;
  }
};
</script>
