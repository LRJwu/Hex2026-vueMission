<script setup>
import { ref } from 'vue' // 產品資料格式
import axios, { create } from 'axios'
const API_BASE= import .meta.env.VITE_API_BASE;
const API_PATH= import .meta.env.VITE_API_PATH;
const message = ref(null);// 訊息提示

const products = ref(null)
const productDetail = ref(null)
////// 取得api產品資料
const apiGetProducts = async () => {
  try {
    const response = await axios.get(`${API_BASE}/api/${API_PATH}/admin/products`);
    products.value = Object.values(response.data.products);// 將產品物件轉為陣列
    console.log(products.value);
  } catch (error) {
    console.error('取得產品資料失敗', error);
    console.log("取得商品錯誤", error.response?.data?.message);
    message.value=`"取得商品錯誤"`;
  }
}
apiGetProducts();
//////end of 取得api產品資料
///// 刪除api產品資料
const apiDelProduct = async(id)=>{
  console.log(`刪除資料:${id}`);
  try{
    const res=await axios.delete(`${API_BASE}/api/${API_PATH}/admin/product/${id}`)
    console.log(`已刪除：${id}`)
    apiGetProducts();
  }catch(err){
    console.log(err)
  }
}
///// end of 刪除api產品資料
</script>

<template>
  
    <div class="row py-3">
      <div class="col-lg-6">
        <h2>產品列表<span class="badge bg-danger px-2">{{ message }}</span></h2>
        <p v-if="products">
          目前有 <span>{{ products.length }}</span> 項產品
        </p>
        <div class="overflow-auto">
          <table class="table table-hover align-middle">
            <thead>
              <tr>
                <th width="150">產品名稱</th>
                <th width="120">原價</th>
                <th width="120">售價</th>
                <th width="150">啟用</th>
                <th width="120">查看細節</th>
                <th width="120">刪除產品</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="pd in products" v-bind:key="pd.id">
                <td>{{ pd.title }}</td>
                <td>{{ pd.origin_price }}</td>
                <td>{{ pd.price }}</td>
                <td class="text-center">
                  <span v-if="pd.is_enabled" class="text-success"><i class="bi bi-check-circle"></i></span>
                  <span v-else class="text-danger"><i class="bi bi-x-circle-fill"></i></span>
                </td>
                <td>
                  <button v-on:click="productDetail = pd" type="button" class="btn btn-info border btn-sm">
                    查看
                  </button>
                </td>
                <td width="120">
                  <button type="button" class="btn btn-primary btn-sm"
                  @click="apiDelProduct(pd.id)"
                  > 刪除
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <div class="col-lg-6">
        <h2>單一產品細節</h2>
        <template v-if="productDetail">
          {{ productDetail.id }}
          <div class="card mb-3">
            <template v-if="productDetail.imagesUrl.length > 0">
              <div id="pdImgCaptions" class="carousel slide" :key="productDetail.id">
                <div class="carousel-indicators">
                  <button
                    type="button"
                    data-bs-target="#pdImgCaptions"
                    data-bs-slide-to="0"
                    class="active"
                    aria-current="true"
                    aria-label="Slide 1"
                  ></button>
                  <template v-for="(imgs, imgsIndex) in productDetail.imagesUrl" v-bind:key="imgs">
                    <button
                      type="button"
                      data-bs-target="#pdImgCaptions"
                      :data-bs-slide-to="imgsIndex + 1"
                      aria-label="Slide 2"
                    ></button>
                  </template>
                </div>
                <div class="carousel-inner">
                  <div class="carousel-item active">
                    <img
                      v-bind:src="productDetail.imageUrl"
                      class="d-block img-fluid w-100"
                      alt="主圖"
                    />
                  </div>
                  <div
                    v-for="(imgs, imgsIndex) in productDetail.imagesUrl"
                    v-bind:key="imgs"
                    class="carousel-item"
                  >
                    <img
                      v-bind:src="imgs"
                      v-bind:alt="productDetail.title"
                      class="d-block img-fluid w-100"
                    />
                  </div>
                </div>
                <button
                  class="carousel-control-prev"
                  type="button"
                  data-bs-target="#pdImgCaptions"
                  data-bs-slide="prev"
                >
                  <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span class="visually-hidden">Previous</span>
                </button>
                <button
                  class="carousel-control-next"
                  type="button"
                  data-bs-target="#pdImgCaptions"
                  data-bs-slide="next"
                >
                  <span class="carousel-control-next-icon" aria-hidden="true"></span>
                  <span class="visually-hidden">Next</span>
                </button>
              </div>
            </template>
            <template v-else>
              <img
                v-bind:src="productDetail.imageUrl"
                class="card-img-top primary-image"
                alt="主圖"
              />
            </template>
            <div class="card-body">
              <h5 class="card-title">
                {{ productDetail.title }}
                <span class="badge bg-primary ms-2">{{ productDetail?.category }}</span>
              </h5>
              <p class="card-text">商品描述：{{ productDetail?.description }}</p>
              <p class="card-text">商品內容：{{ productDetail?.content }}</p>
              <div class="d-flex align-items-center">
                <p class="card-text me-2 text-danger fs-2">${{ productDetail?.price }}</p>
                <p class="card-text text-secondary">
                  <del>{{ productDetail?.origin_price }}</del>
                </p>
                元 / {{ productDetail?.unit }}
              </div>
            </div>
          </div>
        </template>
        <p v-else class="text-secondary">請選擇一個商品查看</p>
      </div>
    </div>
  
</template>

<style scoped>
</style>
