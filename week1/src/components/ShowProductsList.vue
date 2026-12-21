<script setup>
import {ref } from 'vue'
// 產品資料格式
const productsData=[
  {
    category: "甜甜圈",
    content: "尺寸：14x14cm",
    description: "濃郁的草莓風味，中心填入滑順不膩口的卡士達內餡，帶來滿滿幸福感！",
    id: "-L9tH8jxVb2Ka_DYPwng",
    is_enabled: 1,
    origin_price: 150,
    price: 99,
    title: "草莓莓果夾心圈",
    unit: "個",
    num: 10,
    imageUrl: "https://images.unsplash.com/photo-1583182332473-b31ba08929c8?ixid=MnwxMjA3fDB8MHxzZWFyY2h8NzR8fGRvbnV0fGVufDB8fDB8fA%3D%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=60",
    imagesUrl: [
      "https://images.unsplash.com/photo-1626094309830-abbb0c99da4a?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=2832&q=80",
      "https://images.unsplash.com/photo-1559656914-a30970c1affd?ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTY0fHxkb251dHxlbnwwfHwwfHw%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=60"
    ]
  },
  {
    category: "蛋糕",
    content: "尺寸：6寸",
    description: "蜜蜂蜜蛋糕，夾層夾上酸酸甜甜的檸檬餡，清爽可口的滋味讓人口水直流！",
    id: "-McJ-VvcwfN1_Ye_NtVA",
    is_enabled: 0,
    origin_price: 1000,
    price: 900,
    title: "蜂蜜檸檬蛋糕",
    unit: "個",
    num: 1,
    imageUrl: "https://images.unsplash.com/photo-1627834377411-8da5f4f09de8?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=1001&q=80",
    imagesUrl: [
      "https://images.unsplash.com/photo-1618888007540-2bdead974bbb?ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=987&q=80",
    ]
  },
  {
    category: "蛋糕",
    content: "尺寸：6寸",
    description: "法式煎薄餅加上濃郁可可醬，呈現經典的美味及口感。",
    id: "-McJ-VyqaFlLzUMmpPpm",
    is_enabled: 1,
    origin_price: 700,
    price: 600,
    title: "暗黑千層",
    unit: "個",
    num: 15,
    imageUrl: "https://images.unsplash.com/photo-1505253149613-112d21d9f6a9?ixid=MnwxMjA3fDB8MHxzZWFyY2h8NDZ8fGNha2V8ZW58MHx8MHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=60",
    imagesUrl: [
      "https://images.unsplash.com/flagged/photo-1557234985-425e10c9d7f1?ixid=MnwxMjA3fDB8MHxzZWFyY2h8MTA5fHxjYWtlfGVufDB8fDB8fA%3D%3D&ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=60",
      "https://images.unsplash.com/photo-1540337706094-da10342c93d8?ixid=MnwxMjA3fDB8MHxzZWFyY2h8NDR8fGNha2V8ZW58MHx8MHx8&ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=60"
    ]
  }
]


    const products = ref(productsData);
    const total=productsData.length;
    const productDetail=ref(null);

</script>

<template>
  <div class="container">
      <div class="row py-3">
        <div class="col-lg-6">
          <h2>產品列表</h2>
          <table class="table table-hover mt-4">
            <thead>
              <tr>
                <th width="150">產品名稱</th>
                <th width="120">
                  原價
                </th>
                <th width="120">
                  售價
                </th>
                <th width="150">
                  是否啟用
                </th>
                <th width="120">
                  查看細節
                </th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="pd in products" v-bind:key="pd.id">
                <td width="150">{{pd.title}}</td>
                <td width="120">
                  {{ pd.origin_price }}
                </td>
                <td width="120">
                  {{ pd.price }}
                </td>
                <td width="150">
                  <span v-if="pd.is_enabled" class="text-success">啟用</span>
                  <span v-else class="text-danger">未啟用</span>
                </td>
                <td width="120">
                  <button v-on:click="productDetail = pd" type="button" class="btn btn-primary">查看細節</button>
                </td>
              </tr>
            </tbody>
          </table>
          <p>目前有 <span>{{total}}</span> 項產品</p>
        </div>
        <div class="col-lg-6">
          <h2>單一產品細節</h2>
          <template v-if="productDetail != null">
            <div class="card mb-3">
            <template v-if="productDetail.imagesUrl.length > 0">
              <div id="pdImgCaptions" class="carousel slide">
                <div class="carousel-indicators">
                  <button type="button" data-bs-target="#pdImgCaptions" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
                  <template v-for="(imgs,imgsIndex) in productDetail.imagesUrl" v-bind:key="imgs">
                  <button type="button" data-bs-target="#pdImgCaptions" :data-bs-slide-to="imgsIndex+1" aria-label="Slide 2"></button>
                  </template>
                </div>
                <div class="carousel-inner">
                  <div class="carousel-item active">
                    <img v-bind:src="productDetail.imageUrl" class="d-block img-fluid w-100" alt="主圖">       
                  </div>
                  <div v-for="(imgs,imgsIndex) in productDetail.imagesUrl" v-bind:key="imgs" class="carousel-item">
                    <img v-bind:src="imgs" v-bind:alt="productDetail.title" class="d-block img-fluid w-100">                
                  </div>
                </div>
                <button class="carousel-control-prev" type="button" data-bs-target="#pdImgCaptions" data-bs-slide="prev">
                  <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                  <span class="visually-hidden">Previous</span>
                </button>
                <button class="carousel-control-next" type="button" data-bs-target="#pdImgCaptions" data-bs-slide="next">
                  <span class="carousel-control-next-icon" aria-hidden="true"></span>
                  <span class="visually-hidden">Next</span>
                </button>
              </div>
            </template>
            <template v-else>
              <img v-bind:src="productDetail.imageUrl" class="card-img-top primary-image" alt="主圖">
            </template>
              <div class="card-body">
                <h5 class="card-title">
                  {{productDetail.title}}
                  <span class="badge bg-primary ms-2">{{productDetail?.category}}</span>
                </h5>
                <p class="card-text">商品描述：{{productDetail?.description}}</p>
                <p class="card-text">商品內容：{{productDetail?.content}}</p>
                <div class="d-flex align-items-center">
                  <p class="card-text me-2 text-danger fs-2">${{productDetail?.price}}</p>
                  <p class="card-text text-secondary"><del>{{productDetail?.origin_price}}</del></p>
                  元 / {{productDetail?.unit}}
                </div>
              </div>
            </div>
          </template>
          <p v-else class="text-secondary">請選擇一個商品查看</p>
        </div>
      </div>
    </div>
</template>

<style scoped>
.carousel-item img{
  max-height: 250px;
  object-fit: cover;
}
</style>