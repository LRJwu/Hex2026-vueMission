<script setup>
import { ref } from 'vue';
import axios from 'axios';
import CreateProducts from './CreateProducts.vue'
import ShowProductsList from './ShowProductsList.vue';
import Alert from './Alert.vue';
const API_BASE = import .meta.env.VITE_API_BASE;       //API 設定
const msg      = ref(null);                            // 訊息提示
const isAuth   = ref(false);                           // 是否已登入
const formData = ref({ username: '', password: '' });  // 登入表單資料

////// api登入提交
const apiPostSignin = async () => {
  try{
    const res = await axios.post(`${API_BASE}/admin/signin`,formData.value)
    if(res.data){
      msg.value = { text:res.data.message,m:'歡迎使用會員功能'};
      const {token,expired} = res.data;                             //提取token和expired（過期時）
      const expiredDate= new Date(expired).toUTCString();           //將時間更換成cookie要的格式
      document.cookie=`hexToken=${token};expires=${expiredDate};`;  //將token存入cookie，並設定過期時間
      axios.defaults.headers.common.Authorization=token;//之後的每個請求自動帶上(Authorization)身分驗證=token
      isAuth.value=true;
    };
  }catch(err){
    msg.value={
      status: err.response?.status,         //抓狀態 400
      text  : err.response?.statusText      //抓狀態文字
            + err.response?.data?.message,  //抓錯誤訊息
    }
  }
}
/////end of api登入提交
///// api檢查登入狀態
const apiPostCheck = async()=>{
  const token = document.cookie//取得cookie的資料
                .split(';').find((row)=>row.startsWith('hexToken='))?.split('=')[1];//從cookie資料內拆分到token的資料
    msg.value = { text:'登入中...'};
  if(!token){ msg.value = null; return };//如果沒有找到cookie的token就跳出本函式
  axios.defaults.headers.common.Authorization=token;//之後的每個請求自動帶上(Authorization)身分驗證=token
  try{
    await axios.post(`${API_BASE}/api/user/check`);
    msg.value = { text:'歡迎回到會員中心'};
    isAuth.value=true;
  }catch (err) {
    // console.error(`驗證失敗: ${err.response?.data?.message || err.message}`);
    msg.value={
      status: err.response?.status,         //抓狀態 400
      text  : err.response?.statusText      //抓狀態文字
            + err.response?.data?.message,  //抓錯誤訊息
    }
  }
};
////end of api檢查登入狀態
//// api登出
const apiPostLogout =async()=>{
  msg.value = { text:'登出中...'};
  try{
    const res =await axios.post(`${API_BASE}/logout`);
    if(res.data){
      console.log(res.data)
      msg.value = { text:'登出!'};
      isAuth.value = false;
      document.cookie = `hexToken=; max-age=0;`;         // 將 cookie裡的 token 清除
      delete axios.defaults.headers.common.Authorization;//請除axios裡的Authorization裡的Token
    }

  }catch(err){
    console.log(err)
    msg.value={
      status: err.response?.status,         //抓狀態 400
      text  : err.response?.statusText      //抓狀態文字
            + err.response?.data?.message,  //抓錯誤訊息
    }
  }
};
///end of api登出
apiPostCheck();
</script>
<template>
  <div class="container px-5 py-3">
    <div class="row justify-content-end">
      <Alert :msgT="msg.status" :msg="msg.text" :css="msg.status" v-if="msg"/>
      <button v-if="isAuth" type="button" class="btn btn-danger col-2 mx-3"
        @click="apiPostLogout"
      > 登出
      </button>
    </div>
    
  </div>
  <!-- 登入後要顯示： -->
  <div class="container"  v-if="isAuth">
    <div class="modal fade" id="creatPdModal" aria-hidden="true" aria-labelledby="creatPdModalLabel" tabindex="-1" >
     <div class="modal-dialog modal-dialog-centered">
       <div class="modal-content">
         <div class="modal-header">
           <h3 class="modal-title" id="creatPdModalLabel">
             新增產品
           </h3>
           <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" ></button>
         </div>
         <div class="modal-body">
           <CreateProducts/>
         </div>
       </div>
     </div>
    </div>
    <a class="btn btn-secondary" data-bs-toggle="modal" href="#creatPdModal" role="button" >新增產品</a >

    <div class="row">
      <div class="col"><ShowProductsList/></div>
    </div>
  </div>
  <!-- 登入視窗： -->
  <div v-else class="container">
    <div class="p-5 bg-dark text-light rounded-1">
      <form @submit.prevent="apiPostSignin" class="row g-3 align-content-center">
        <div class="form-floating">
          <input
          type="email"
          class="form-control"
          name="userEmail"
          id="userEmail"
          v-model="formData.username"
          />
          <label for="userEmail" class="form-label">帳號:</label>
        </div>
        <div class="form-floating">
          <input
          type="password"
          class="form-control"
          name="UserPassword"
          id="UserPassword"
          v-model="formData.password"
          />
          <label for="UserPassword" class="form-label">密碼:</label>
        </div>
        
        <button type="submit" class="btn btn-primary" > 登入 </button>
      </form>
    </div>
    
  </div>
  
</template>
