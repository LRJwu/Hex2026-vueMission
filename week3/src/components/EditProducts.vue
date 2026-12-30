<script setup>
import { ref } from 'vue'
import axios from 'axios'
// import ShowProductsList from './ShowProductsList.vue';
const API_BASE= import .meta.env.VITE_API_BASE;  //api路徑
const API_PATH= import .meta.env.VITE_API_PATH;  //api金鑰
const msg = ref(null);                           //訊息提示
const newProduct=ref({                           //新產品資料
    "title": `${Math.floor(Math.random() * 10)}[賣]動物園造型衣服`,
    "category": "衣服2",
    "origin_price": 100,
    "price": 300,
    "unit": "個",
    "description": "Sit down please 名設計師設計",
    "content": "這是內容",
    "is_enabled": 1,
    "imageUrl": "主圖網址",
    "imagesUrl": [
      "圖片網址一",
      "圖片網址二",
      "圖片網址三",
      "圖片網址四",
      "圖片網址五"
    ]
  })
////// 修改api產品資料
function editProduct(id){
  console.log('修改！')
};
defineExpose({ editProduct });
const apiPutProduct=async()=>{
    console.log(`修改產品資料`);
  msg.value = { text:'修改產品資料'};
  try{
    // const res=await axios.post(`${API_BASE}/api/${API_PATH}/admin/product/`,{data:newProduct.value});
    console.log(`修改產品資料`);
    console.log(res.data)
  }
  catch(err){
    console.log(`修改商品失敗：${err.response?.data?.message}`)
    console.log(err)
  }
}
//////end of 修改api產品資料
</script>

<template>
  <form @submit.prevent="apiPostProducts" id="createProductForm" class="row align-items-center g-3">
    <div class="col-md-6">
      <div class="form-floating">
        <input
          type="text"
          class="form-control"
          name="pdName"
          id="pdName"
          placeholder=""
          v-model="newProduct.title"
        />
        <label for="pdName">產品名稱</label>
      </div>
    </div>
    
    <div class="col-md-3 col-8">
      <div class="form-floating">
        <input
          type="text"
          class="form-control"
          name="pdCategory"
          id="pdCategory"
          placeholder=""
          v-model="newProduct.category"
        />
        <label for="pdCategory">分類</label>
      </div>
      
    </div>
    <div class="col-md-3 col-4">
      <div class="form-floating">
        <input
          type="text"
          class="form-control"
          name="pdUnit"
          id="pdUnit"
          placeholder=""
          v-model="newProduct.price"
        />
        <label for="pdUnit">單位</label>
      </div>
    </div>
    
    <div class="col-12">
      <div class="input-group">
        <label class="input-group-text" for="pdImgsUrl1">主圖網址</label>
        <input
          type="text"
          class="form-control"
          name="pdImgUrl"
          id="pdImgUrl"
          placeholder="http://..."
          v-model="newProduct.imageUrl"
        />
      </div>
    </div>
    <div class="col-4">
      <div class="form-floating">
        <input
          type="text"
          class="form-control"
          name="pdOPrice"
          id="pdOPrice"
          placeholder=""
          v-model="newProduct.origin_price"
        />
        <label for="pdOPrice">原價</label>
      </div>
      
    </div>
    <div class="col-4">
      <div class="form-floating">
        <input
          type="text"
          class="form-control"
          name="pdPrice"
          id="pdPrice"
          placeholder=""
          v-model="newProduct.price"
        />
        <label for="pdPrice">售價</label>
      </div>
      
    </div>
    <div class="col-4">
      <div class="form-check form-switch fs-2 ms-auto">
        <input
          class="form-check-input bg-success"
          type="checkbox"
          id="pdEnabled"
          checked
          :true-value="1"
          :false-value="0"
          v-model="newProduct.is_enabled"
        />
        <label class="form-check-label fs-5 p-1" for="pdEnabled">啟用</label>
      </div>
    </div>
    
    <div class="col-12">
      <div class="form-floating">
        <textarea
          class="form-control"
          name="pdDescription"
          id="pdDescription"
          placeholder=""
          style="height: 5em;"
          v-model="newProduct.description"
        />
        <label for="pdDescription">描述</label>
      </div>
    </div>
    <div class="col-12">
      <div class="form-floating">
        <textarea
          class="form-control"
          name="pdContent"
          id="pdContent"
          placeholder=""
          style="height: 5em;"
          v-model="newProduct.content"
        />
        <label for="pdContent">內容資訊</label>
      </div>
    </div>
    
    <div class="col-12">
      <div class="input-group input-group-sm">
        <label class="input-group-text" for="pdImgsUrl1">圖片網址一</label>
        <input
          type="text"
          class="form-control"
          name="pdImgsUrl1"
          id="pdImgsUrl1"
          placeholder="http://..."
          v-model="newProduct.imagesUrl[0]"
        />
      </div>
    </div>
    
    <div class="col-12">
      <div class="input-group input-group-sm">
        <label class="input-group-text" for="pdImgsUrl2">圖片網址二</label>
        <input
          type="text"
          class="form-control"
          name="pdImgsUrl2"
          id="pdImgsUrl2"
          placeholder="http://..."
          v-model="newProduct.imagesUrl[1]"
        />
      </div>
    </div>
    
    <div class="col-12">
      <div class="input-group input-group-sm">
        <label class="input-group-text" for="pdImgsUrl3">圖片網址三</label>
        <input
          type="text"
          class="form-control"
          name="pdImgsUrl3"
          id="pdImgsUrl3"
          placeholder="http://..."
          v-model="newProduct.imagesUrl[2]"
        />
      </div>
    </div>
    
    <div class="col-12">
      <div class="input-group input-group-sm">
        <label class="input-group-text" for="pdImgsUrl4">圖片網址四</label>
        <input
          type="text"
          class="form-control"
          name="pdImgsUrl4"
          id="pdImgsUrl4"
          placeholder="http://..."
          v-model="newProduct.imagesUrl[3]"
        />
      </div>
    </div>
    
    <div class="col-12">
      <div class="input-group input-group-sm">
        <label class="input-group-text" for="pdImgsUrl5">圖片網址五</label>
        <input
          type="text"
          class="form-control"
          name="pdImgsUrl5"
          id="pdImgsUrl5"
          placeholder="http://..."
          v-model="newProduct.imagesUrl[4]"
        />
      </div>
    </div>
  </form>
  
</template>

<style scoped>

</style>
