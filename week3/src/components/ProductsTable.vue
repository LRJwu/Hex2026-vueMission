<script setup>
import {ref} from 'vue';
import axios from 'axios';
import ProductCard from './ProductCard.vue';
import ProductModal from './ProductModal.vue';
const API_BASE=import .meta.env.VITE_API_BASE;
const API_PATH=import .meta.env.VITE_API_PATH;
const products=ref(null);
const product=ref(null);
const refProductModal=ref();//取得子元件參照
const modalContent=ref({ });
//// 呼叫子元件的modal
const handleOpenModal=(type,product)=>{
    modalContent.value={
        type,
        product:{...product}
    }
    refProductModal.value.openModal();
}
//// end 呼叫子元件的modal
////// 取得api產品資料
const apiGetProducts = async()=>{
    try{
        const res = await axios.get(`${API_BASE}/api/${API_PATH}/admin/products`);
        if(res){console.log(res.data);
        products.value = Object.values(res.data.products);//將回傳的物件轉成陣列
        console.log(products.value);}
    }catch(err){
        console.error(`取得api產品資料 失敗：${err}`)
        console.log(`api回傳：${err.response?.data?.message}`);
    }finally{
        console.log(`結束api取資料`)
    }
};
apiGetProducts();
////// end of 取得api產品資料
</script>
<template>
    <div class="container pb-3 text-end">
        <a class="btn btn-secondary" href="#pdModal" role="button" 
         @click="handleOpenModal('create')">新增產品</a >
    </div>
    <ProductModal
        ref="refProductModal"
        :type="modalContent.type" :product="modalContent.product"
        @modalOver="apiGetProducts"
    />
    <div class="container">
        <div class="row g-3">
            <div class="order-2" :class="product ? 'col-md-7':'col'">
                <div class="table-responsive p-3 rounded-1 bg-body" >
                    <table class="table table-hover align-middle text-center" >
                        <thead>
                            <tr>
                                <th scope="col">分類</th>
                                <th scope="col">產品</th>
                                <th scope="col">原價</th>
                                <th scope="col">售價</th>
                                <th scope="col">啟用</th>
                                <th scope="col">編輯</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="pds in products" :key="pds.id">
                                <td scope="row">{{pds?.category}}</td>
                                <td>
                                    {{pds?.title}}
                                    <div style="height: 2em;"><img :src="pds?.imageUrl" class="img-fluid w-100 h-100 object-fit-cover" :alt="`圖：${pds?.title}`" /></div>
                                </td>
                                <td>$<del class="text-black-50">{{pds?.origin_price}}</del></td>
                                <td>${{pds.price}}</td>
                                <td>
                                    <span
                                     :class="pds.is_enabled ? 'text-success':'text-danger'">
                                        <i v-if="pds.is_enabled" class="bi bi-check-circle"></i>
                                        <i v-else="pds.is_enabled" class="bi bi-x-circle-fill"></i>
                                    </span>
                                </td>
                                <td>
                                    <div class="btn-group" role="group">
                                        <button type="button" class="btn btn-sm border btn-danger"
                                         href="#pdModal" role="button"
                                         @click="handleOpenModal('del', pds)"
                                         >刪除
                                        </button>
                                        <button type="button" class="btn btn-sm border btn-success"
                                        href="#pdModal" role="button"
                                        @click="handleOpenModal('edit', pds)"
                                            >編輯
                                        </button>
                                        <button type="button" class="btn btn-sm border btn-info"
                                            @click="product=pds"
                                            >查看
                                        </button>
                                    </div>
                                    
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div v-if="product" class="col-md-5 order-1 order-md-2">
                <ProductCard :pd="product"/>
            </div>
        </div>
    </div>
</template>
<style coped>
</style>