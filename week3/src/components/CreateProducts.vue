<script setup>
import { ref } from 'vue' // 產品資料格式
import axios from 'axios'
//API 設定
// const API_BASE= import .meta.env.VITE_API_BASE;
// const API_PATH= import .meta.env.VITE_API_PATH;
// const message = ref(null);// 訊息提示

////// 取得產品資料

//////end of 取得產品資料
</script>

<template>
  <h2>新增產品</h2>
  <form id="createProductForm" class="row align-items-center g-3">
    <div class="col-md-6">
      <div class="form-floating">
        <input
          type="text"
          class="form-control"
          name="pdName"
          id="pdName"
          placeholder=""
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
        />
        <label for="pdPrice">售價</label>
      </div>
      
    </div>
    <div class="col-4">
      <div class="form-check form-switch fs-2 ms-auto">
        <input
          class="form-check-input"
          type="checkbox"
          id="flexSwitchCheckChecked"
          checked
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
        />
      </div>
    </div>
    <button
      type="submit"
      class="btn btn-primary"
    >
      新增
    </button>
    
  </form>
  
</template>

<style scoped>
</style>
