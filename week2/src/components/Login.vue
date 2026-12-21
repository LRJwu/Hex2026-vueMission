<script setup>
import { ref } from 'vue';
import axios from 'axios';
import ShowProductsList from './ShowProductsList.vue';

const API_BASE= import .meta.env.VITE_API_BASE;
const API_PATH= import .meta.env.VITE_API_PATH;
const isAuth = ref(false);
const formData = ref({
  username: '',
  password: ''
});

const loginSubmit = async () => {
  try {
    const response = await axios.post(`${API_BASE}/admin/signin`, formData.value);
    console.log('登入成功', response.data);
    isAuth.value = true;
  } catch (error) {
    console.error('登入失敗', error.response.data);
  }
};
</script>
<template>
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
  <ShowProductsList v-else />
</template>
