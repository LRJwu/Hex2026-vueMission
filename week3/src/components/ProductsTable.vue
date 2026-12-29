<script setup>
import {ref} from 'vue';
import axios from 'axios';
const API_BASE=import .meta.env.VITE_API_BASE;
const API_PATH=import .meta.env.VITE_API_PATH;
const products=ref(null);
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
    <div class="container">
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
                    <tr v-for="pd in products" :key="pd.id">
                        <td scope="row">{{pd?.category}}</td>
                        <td>
                            {{pd?.title}}
                            <img :src="pd?.imageUrl" class="img-fluid rounded-1" :alt="`圖：${pd?.title}`" />
                        </td>
                        <td>$<del class="text-black-50">{{pd?.origin_price}}</del></td>
                        <td>${{pd.price}}</td>
                        <td>
                            <span
                             :class="pd.is_enabled ? 'text-success':'text-danger'">
                                <i v-if="pd.is_enabled" class="bi bi-check-circle"></i>
                                <i v-else="pd.is_enabled" class="bi bi-x-circle-fill"></i>
                            </span>
                        </td>
                        <td>
                            <div class="btn-group" role="group">
                                <button type="button" class="btn btn-sm border btn-danger">刪除</button>
                                <button type="button" class="btn btn-sm border btn-success">編輯</button>
                                <button type="button" class="btn btn-sm border btn-info">查看</button>
                            </div>
                            
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
        
    </div>
</template>
<style coped>
</style>