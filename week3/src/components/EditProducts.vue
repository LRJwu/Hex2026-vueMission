<script setup>
import { ref, watch } from 'vue'
import axios from 'axios'
const API_BASE= import .meta.env.VITE_API_BASE;  //api路徑
const API_PATH= import .meta.env.VITE_API_PATH;  //api金鑰
const msg = ref(null);                           //訊息提示
const editProduct=ref({}); //放編輯的產品資料
const images=ref(null);
const emit = defineEmits(["editOver"]);//傳送回父元件，行動完成
const props = defineProps({   //從父元件取得資料
  editPd:''
});
watch(()=>props.editPd,(newValue,oldValue)=>{
  editProduct.value={...props.editPd};
},{immediate:true});

const apiPutProduct=async()=>{
    msg.value = { text:'修改產品資料'};
  try{
    const res=await axios.put(`${API_BASE}/api/${API_PATH}/admin/product/${editProduct.value.id}`,{data:editProduct.value});
    if(res){
      console.log(res.data)
    }
  }
  catch(err){
    console.log(`修改商品失敗：${err.response?.data?.message}`)
    console.log(err)
  }finally{
    emit("editOver");
  }
}
//////end of 修改api產品資料
defineExpose({                           //讓父元素可以使用的函數方法
  apiPutProduct
})
</script>

<template>
  <form @submit.prevent="apiPutProduct" id="editProductForm" class="row align-items-center g-3">
    <div class="col-lg-6">
      <div class="form-floating">
        <input
          type="text"
          class="form-control"
          name="pdName"
          id="pdName"
          placeholder="產品名稱"
          v-model="editProduct.title"
        />
        <label for="pdName">產品名稱</label>
      </div>
    </div>
    
    <div class="col-lg-3 col-4">
      <div class="form-floating">
        <input
          type="text"
          class="form-control"
          name="pdUnit"
          id="pdUnit"
          placeholder="個"
          v-model="editProduct.unit"
        />
        <label for="pdUnit">單位</label>
      </div>
    </div>
    <div class="col-lg-3 col-8">      
      <div class="form-floating">
        <select
          class="form-select form-select-lg"
          name="pdCategory"
          id="pdCategory"
          placeholder="產品分類"
          v-model="editProduct.category"
        >
          <option value="陶盤">陶盤</option>
          <option value="吊飾">吊飾</option>
          <option value="冰箱貼">冰箱貼</option>
        </select>
        <label for="pdCategory">分類</label>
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
          v-model="editProduct.imageUrl"
        />
      </div>
    </div>
    <div class="col-4">
      <div class="form-floating">
        <input
          type="number"
          class="form-control"
          name="pdOPrice"
          id="pdOPrice"
          placeholder=""
          v-model="editProduct.origin_price"
        />
        <label for="pdOPrice">原價</label>
      </div>
      
    </div>
    <div class="col-4">
      <div class="form-floating">
        <input
          type="number"
          class="form-control"
          name="pdPrice"
          id="pdPrice"
          placeholder=""
          v-model="editProduct.price"
        />
        <label for="pdPrice">售價</label>
      </div>
      
    </div>
    <div class="col-4">
      <div class="form-check form-switch fs-2 ms-auto">
        <input
          class="form-check-input"
          type="checkbox"
          id="pdEnabled"
          checked
          :true-value="1"
          :false-value="0"
          v-model="editProduct.is_enabled"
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
          v-model="editProduct.description"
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
          v-model="editProduct.content"
        />
        <label for="pdContent">內容資訊</label>
      </div>
    </div>
    <div v-for="img,index in editProduct.imagesUrl" :key="index" class="col-12">
      <div class="input-group inupt-gruop-sm">
        <label class="input-group-text"
         :for="`pdImgsUrl${index}`">圖片{{ index +1 }}</label>
         <input type="text" class="form-control" placeholder="http://..."
             :name="`pdImgsUrl${index}`"
             :id="`pdImgsUrl${index}`"
             v-model="editProduct.imagesUrl[index]"
           />
      </div>
    </div>
    
    <h6>{{ msg?.text }}</h6>
    
  </form>
</template>

<style scoped>

</style>
