<script setup>
import { ref } from 'vue';
import axios from 'axios';
import ShowProductsList from './ShowProductsList.vue';
//API 設定
const API_BASE= import .meta.env.VITE_API_BASE;
const message = ref(null);// 訊息提示
const isAuth = ref(false);// 是否已登入
const formData = ref({ username: '', password: '' });// 登入表單資料

//////登入提交
const loginSubmit = async () => {
  try {
    const response = await axios.post(`${API_BASE}/admin/signin`, formData.value);
    if(response.data){
      message.value = '登入成功！歡迎使用產品列表';
      ////// 將 token 存入 cookie，並設定過期時間
      const { token, expired } = response.data;
      const expiredDate = new Date(expired).toUTCString();
      document.cookie = `hexToken=${token}; path=/; expires=${expiredDate};`;
      ////// --end of 將 token 存入 cookie，並設定過期時間
      axios.defaults.headers.common.Authorization = token; // 之後的每個請求都會自動帶上 token
      isAuth.value = true;
    };
  } catch (error) {
    console.error('登入失敗', error.response.data);
    message.value = `登入失敗:${error.response?.data?.message || error.message}`;
  }
};
/////end of 登入提交
////// api登出
const logoutSubmit = async () => {
  try {
    const response = await axios.post(`${API_BASE}/logout`);
    if(response.data){
      message.value = '登出成功！';
      ////
      document.cookie = `hexToken=""; path=/; expires="";`;// 將 cookie裡的 token 清除
      axios.defaults.headers.common.Authorization = ""; // 之後的每個請求都會自動帶上 token
      isAuth.value = true;
    };
  } catch (error) {
    console.error('登出失敗', error.response.data);
    message.value = `登出失敗:${error.response?.data?.message || error.message}`;
  }
};
/////end of api登出
// 檢查 cookie 裡的 token：驗證通過就直接進產品畫面，沒有 token 或驗證失敗則留在登入畫面
const checkLogin = async () => {
  const token = document.cookie
    .split('; ')
    .find((row) => row.startsWith('hexToken='))
    ?.split('=')[1];
  if (!token) return;

  axios.defaults.headers.common.Authorization = token;
  try {
    await axios.post(`${API_BASE}/api/user/check`);
    isAuth.value = true;
  } catch (error) {
    console.error(`驗證失敗: ${error.response?.data?.message || error.message}`);
  }
};
// onMounted(() => {
  checkLogin();
// });
</script>
<template>
  <template v-if="message">
    <div class="container">
      <h4 class="text-center"><span class="badge p-2" :class="{'bg-danger':!isAuth,'bg-success':isAuth}">{{ message }}</span></h4>
    </div>
  </template>
  <div v-if="!isAuth" class="container bg-dark text-light py-5">
      <div class="row py-3 justify-content-center">
        <div class="col-md-6">
          <h2>登入頁面</h2>
          <form id="login-form" @submit.prevent="loginSubmit">
            <div class="mb-3">
              <label for="email" class="form-label">Email</label>
              <input type="email" class="form-control" id="email" placeholder="請輸入 Email" 
              v-model="formData.username"
              />
            </div>
            <div class="mb-3">
              <label for="password" class="form-label">密碼</label>
              <input
               type="password" class="form-control" id="password" placeholder="請輸入密碼" 
               v-model="formData.password"
               />
            </div>
            <button type="submit" class="btn btn-primary">登入</button>
          </form>
        </div>
      </div>
  </div>
  <div v-else class="container">
    <ShowProductsList/>
  </div>
</template>
