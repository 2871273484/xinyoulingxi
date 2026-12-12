<template>
  <div id="teamAddPage">
    <van-form @submit="onSubmit">
      <van-cell-group inset>
        <van-field
            v-model="addTeamData.name"
            name="name"
            label="队伍名"
            placeholder="请输入队伍名"
            :rules="[{ required: true, message: '请输入队伍名' }]"
        />
        <van-field
            v-model="addTeamData.description"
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
        <van-field name="stepper" label="最大人数">
          <template #input>
            <van-stepper v-model="addTeamData.maxNum" max="10" min="3"/>
          </template>
        </van-field>
        <van-field name="radio" label="队伍状态">
          <template #input>
            <van-radio-group v-model="addTeamData.status" direction="horizontal">
              <van-radio :name="0">公开</van-radio>
              <van-radio :name="1">私有</van-radio>
              <van-radio :name="2">加密</van-radio>
            </van-radio-group>
          </template>
        </van-field>
        <van-field
            v-if="Number(addTeamData.status) === 2"
            v-model="addTeamData.password"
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
import {useRouter} from "vue-router";
import {computed, ref} from "vue";
import {Toast} from "vant";
import {addTeam} from "../services/team";

const router = useRouter();
const showPicker = ref(false);
const loading = ref(false);
const minDate = new Date();
const pickerDate = ref(new Date(Date.now() + 24 * 60 * 60 * 1000));

const addTeamData = ref({
  name: '',
  description: '',
  expireTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) as Date | null,
  maxNum: 3,
  password: '',
  status: 0,
});
pickerDate.value = addTeamData.value.expireTime as Date;

const expireTimeText = computed(() => {
  if (!addTeamData.value.expireTime) return '点击选择过期时间';
  return displayDate(addTeamData.value.expireTime);
});

const formatDate = (date: Date) => {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
};

const displayDate = (date: Date) => {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const onConfirmExpire = (value: Date) => {
  addTeamData.value.expireTime = value;
  showPicker.value = false;
};

const onSubmit = async () => {
  if (!addTeamData.value.name?.trim()) {
    Toast.fail('请输入队伍名');
    return;
  }
  if (Number(addTeamData.value.status) === 2 && !addTeamData.value.password) {
    Toast.fail('加密队伍需要密码');
    return;
  }
  loading.value = true;
  try {
    const postData = {
      ...addTeamData.value,
      status: Number(addTeamData.value.status),
      expireTime: addTeamData.value.expireTime
          ? formatDate(addTeamData.value.expireTime)
          : undefined,
    };
    const res = await addTeam(postData);
    if (res?.code === 0 && res.data) {
      Toast.success('创建成功');
      await router.replace('/team');
    } else {
      Toast.fail(res?.description || '创建失败');
    }
  } catch (e) {
    Toast.fail('创建失败');
  } finally {
    loading.value = false;
  }
};
</script>
