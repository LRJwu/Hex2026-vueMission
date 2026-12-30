<script setup>
import {onMounted, ref, useTemplateRef, watch} from 'vue';
import axios from 'axios';
import { Modal } from "bootstrap";
import CreateProducts from './CreateProducts.vue'
import EditProduct from'./EditProducts.vue'
const API_BASE=import .meta.env.VITE_API_BASE;
const API_PATH=import .meta.env.VITE_API_PATH;
const refCreatePd=ref()//取得子元件參照
const refEditPd=ref()//取得子元件參照
const pdModalRef=useTemplateRef('pdModal');  //以dom元素抓到modal,才能用bootstrap的方法
let pdModal=null
onMounted(()=>{
    pdModal = new Modal(pdModalRef.value);   //用bootstrap的方法
});
const openModal=()=>{ pdModal?.show() }      //定義開啟modal
const closeModal=()=>{ pdModal?.hide() }     //定義關閉modal
defineExpose({                               // 給父元件的方法
    openModal,closeModal
});
const emit=defineEmits(['modalOver'])        // 通知父元件的事件
const props = defineProps({                  // 從父元件取得資料
    type:{default:''},                       //del,create,edit...
    title:{default:"彈跳視窗標題"},
    btnText:{default:"存檔"},
    product:'',
})
////取得modal的型別資料做修改
const mTitle=ref(props.title);
const mBtn=ref(props.btnText);
watch(()=>props.type,(newValue,oldValue)=>{
    console.log(props.type)
    if(props.type==='del'){
        mTitle.value=`確定要刪除嗎？`;
        mBtn.value=`確定`;
    }
    else if(props.type==='create'){
        mTitle.value=`新增商品`;
        mBtn.value=`新增`;
    }
    else if(props.type==='edit'){
        mTitle.value=`編輯商品：${props.product.title}`;
        mBtn.value=`存檔`;
    }
});
const handleSubmit = (p) => {
  if (props.type === 'del') {
    apiDelProduct(p)
  } else if (props.type === 'edit') {
    refEditPd.value?.apiPutProduct()
  } else if (props.type === 'create') {
    refCreatePd.value?.apiPostProducts()
  }
}
const finish=()=>{      //所有操作完成後，我要關掉modal然後刷新table
    pdModal?.hide();
    emit('modalOver');//告訴父元件我的modal動作結束了，可以在父元件處理apiGetProducts();
}
///// 刪除api產品資料
const apiDelProduct = async(id)=>{
  console.log(`刪除資料:${id}`);
  try{
    const res=await axios.delete(`${API_BASE}/api/${API_PATH}/admin/product/${id}`);
    if(res){
        console.log(`已刪除：${id}`)
        msg.value=`已刪除：${id}`;
    }
  }catch(err){
    console.log(err)
  }finally{
    finish();
  }
}
///// end of 刪除api產品資料
</script>
<template>
    <div class="modal fade" id="pdModal" tabindex="-1"
        role="dialog" aria-labelledby="modalTitleId" aria-hidden="true"
        ref="pdModal"
        >
        <div class="modal-dialog" role="document">
            <div class="modal-content">
                <div :class="(type==='del') ? 'bg-danger':'bg-dark'" class="modal-header text-bg-dark">
                    <h5 class="modal-title text-white" id="modalTitleId">
                        {{ mTitle }}
                    </h5>
                    <button type="button" class="btn-close" aria-label="Close"
                        @click="closeModal"
                    ></button>
                </div>
                <div class="modal-body">
                    <div class="container-fluid">
                        <CreateProducts
                            v-if="type=='create'"
                            ref="refCreatePd"
                            @create-over="finish"
                        />
                        <EditProduct
                            v-if="type=='edit'"
                            :editPd="product"
                            ref="refEditPd"
                            @edit-over="finish"
                        />
                    </div>
                    <p v-if="type=='del'">你確定要刪除<strong class="text-danger">{{ product.title }}</strong>這筆商品嗎？</p>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary"
                    @click="closeModal"
                    > 關閉
                    </button>
                    <button type="button" class="btn btn-primary"
                        @click="handleSubmit(product.id)">{{mBtn}}</button>
                </div>
            </div>
        </div>
    </div>    
</template>
<style coped>
</style>