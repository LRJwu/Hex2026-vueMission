<script setup>
import { ref } from 'vue';
import axios from 'axios';
import ShowProductsList from './ShowProductsList.vue';
//API 設定
const API_BASE= import .meta.env.VITE_API_BASE;
const API_PATH= import .meta.env.VITE_API_PATH;
const message = ref(null);// 訊息提示
const isAuth = ref(false);// 是否已登入
const formData = ref({ username: '', password: '' });// 登入表單資料
//////重新整理後，從 Cookie 讀取 Token 並設定預設 Header
  const savedToken = document.cookie
    .split("; ")
    .find((item) => item.startsWith("hexToken="))
    ?.slice("hexToken=".length);

  if (savedToken) {
    // 修改實體建立時所指派的預設配置
    axios.defaults.headers.common["Authorization"] = savedToken;
    isAuth.value = true; // 設定已登入狀態
  }
//////end of 重新整理後，從 Cookie 讀取 Token 並設定預設 Header
//////登入提交
const loginSubmit = async () => {
  try {
    const response = await axios.post(`${API_BASE}/admin/signin`, formData.value);
    if(response.data){
      // message.value = '登入成功';
      isAuth.value = true;

      ////// 將 token 存入 cookie，並設定過期時間
      const { token, expired } = response.data;
      const expiredDate = new Date(expired).toUTCString();
      document.cookie = `hexToken=${token}; path=/; expires=${expiredDate};`;
      ////// --end of 將 token 存入 cookie，並設定過期時間
      
      axios.defaults.headers.common.Authorization = token;// 之後的每個請求都會自動帶上 token
    };
  } catch (error) {
    console.error('登入失敗', error.response.data);
    // message.value = `登入失敗：${error.response.data.message}`;
  }
};
/////end of 登入提交
</script>
<template>
  <template v-if="message">
    <div class="bg-danger text-white py-3">
      <h2>問題：{{ message }}</h2>
    </div>
  </template>
  <div v-if="!isAuth" class="container bg-dark text-light rounded py-3 px-sm-4">
      <div class="row py-3 justify-content-center">
        <div class="col-md-6">
          <h2 class="text-center">登入頁面</h2>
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
            <button type="submit" class="btn btn-primary d-grid mx-auto w-50">登入</button>
          </form>
        </div>
      </div>
  </div>
  <div v-else class="container">
    <h4 class="badge bg-success w-100 p-2">登入成功！歡迎使用產品列表</h4>  
    <ShowProductsList/>
  </div>
</template>
