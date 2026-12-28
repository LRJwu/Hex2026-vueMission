<script setup>
import { ref } from 'vue' // 產品資料格式
import axios, { create } from 'axios'
// import EditProducts from './EditProducts.vue';
const API_BASE= import .meta.env.VITE_API_BASE;
const API_PATH= import .meta.env.VITE_API_PATH;
const msg = ref(null);// 訊息提示

const products = ref(null)
const productDetail = ref(null)
////// 取得api產品資料
const apiGetProducts = async () => {
  try {
    const response = await axios.get(`${API_BASE}/api/${API_PATH}/admin/products`);
    products.value = Object.values(response.data.products);// 將產品物件轉為陣列
    // console.log(products.value);
  } catch (error) {
    console.error('取得產品資料失敗', error);
    console.log("取得商品錯誤", error.response?.data?.message);
    msg.value=`"取得商品錯誤"`;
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
    msg.value=`已刪除：${id}`;
  }catch(err){
    console.log(err)
  }
}
///// end of 刪除api產品資料
////// 修改api產品資料
const apiPutProduct=async(id)=>{
  // msg.value = { text:`修改產品資料${id}`};
  try{
    const res=await axios.put(`${API_BASE}/api/${API_PATH}/admin/product/${id}`,{data:productDetail.value});
    console.log(`修改產品資料`);
    console.log(res.data)
    apiGetProducts();
  }
  catch(err){
    console.log(`修改商品失敗：${err.response?.data?.message}`)
    console.log(err)
  }
}
//////end of 修改api產品資料
</script>

<template>
  
    <div class="row py-3">
      <div class="col-lg-6">
        <h2>產品列表<span class="badge bg-danger px-2">{{ msg }}</span></h2>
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
          <!-- 彈跳視窗：修改產品資料-->
          <div class="modal fade" id="editPdModal" tabindex="-1" role="dialog" aria-labelledby="modalTitleId" aria-hidden="true" >
            <div class="modal-dialog" role="document">
              <div class="modal-content">
                <div class="modal-header">
                  <h5 class="modal-title" id="modalTitleId"> 修改產品資料 </h5>
                  <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close" ></button>
                </div>
                <div class="modal-body">
                  <form @submit.prevent="apiPutProduct(productDetail.id)" id="editProductForm" class="row align-items-center g-3">
                    <div class="col-md-6">
                      <div class="form-floating">
                        <input type="text" class="form-control" name="pdName" id="pdName" placeholder=""
                          v-model="productDetail.title" />
                        <label for="pdName">產品名稱</label>
                      </div>
                    </div>

                    <div class="col-md-3 col-8">
                      <div class="form-floating">
                        <input type="text" class="form-control" name="pdCategory" id="pdCategory" placeholder=""
                          v-model="productDetail.category" />
                        <label for="pdCategory">分類</label>
                      </div>

                    </div>
                    <div class="col-md-3 col-4">
                      <div class="form-floating">
                        <input type="text" class="form-control" name="pdUnit" id="pdUnit" placeholder=""
                          v-model="productDetail.price" />
                        <label for="pdUnit">單位</label>
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="input-group">
                        <label class="input-group-text" for="pdImgUrl1"
                          :style="{ background: `url(${productDetail.imageUrl}) center 75%/100% no-repeat` }"
                         >主圖網址
                          <!-- <img class="object-fit-scale" :src="productDetail.imageUrl"> -->
                        </label>
                        <input type="text" class="form-control" name="pdImgUrl" id="pdImgUrl" placeholder="http://..."
                          v-model="productDetail.imageUrl" />
                      </div>
                    </div>
                    <div class="col-4">
                      <div class="form-floating">
                        <input type="text" class="form-control" name="pdOPrice" id="pdOPrice" placeholder=""
                          v-model="productDetail.origin_price" />
                        <label for="pdOPrice">原價</label>
                      </div>

                    </div>
                    <div class="col-4">
                      <div class="form-floating">
                        <input type="text" class="form-control" name="pdPrice" id="pdPrice" placeholder=""
                          v-model="productDetail.price" />
                        <label for="pdPrice">售價</label>
                      </div>

                    </div>
                    <div class="col-4">
                      <div class="form-check form-switch fs-2 ms-auto">
                        <input class="form-check-input" type="checkbox" id="pdEnabled" checked :true-value="1"
                          :false-value="0" v-model="productDetail.is_enabled" />
                        <label class="form-check-label fs-5 p-1" for="pdEnabled">啟用</label>
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="form-floating">
                        <textarea class="form-control" name="pdDescription" id="pdDescription" placeholder=""
                          style="height: 5em;" v-model="productDetail.description" />
                        <label for="pdDescription">描述</label>
                      </div>
                    </div>
                    <div class="col-12">
                      <div class="form-floating">
                        <textarea class="form-control" name="pdContent" id="pdContent" placeholder="" style="height: 5em;"
                          v-model="productDetail.content" />
                        <label for="pdContent">內容資訊</label>
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="input-group input-group-sm">
                        <label class="input-group-text" for="pdImgsUrl1"
                        :style="{ background: `url(${productDetail.imagesUrl}) center 75%/100% no-repeat` }"
                        >圖片網址一</label>
                        <input type="text" class="form-control" name="pdImgsUrl1" id="pdImgsUrl1" placeholder="http://..."
                          v-model="productDetail.imagesUrl[0]" />
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="input-group input-group-sm">
                        <label class="input-group-text" for="pdImgsUrl2"
                        :style="{ background: `url(${productDetail.imagesUrl}) center 75%/100% no-repeat` }"
                        >圖片網址二</label>
                        <input type="text" class="form-control" name="pdImgsUrl2" id="pdImgsUrl2" placeholder="http://..."
                          v-model="productDetail.imagesUrl[1]" />
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="input-group input-group-sm">
                        <label class="input-group-text" for="pdImgsUrl3"
                        :style="{ background: `url(${productDetail.imagesUrl}) center 75%/100% no-repeat` }"
                        >圖片網址三</label>
                        <input type="text" class="form-control" name="pdImgsUrl3" id="pdImgsUrl3" placeholder="http://..."
                          v-model="productDetail.imagesUrl[2]" />
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="input-group input-group-sm">
                        <label class="input-group-text" for="pdImgsUrl4"
                        :style="{ background: `url(${productDetail.imagesUrl}) center 75%/100% no-repeat` }"
                        >圖片網址四</label>
                        <input type="text" class="form-control" name="pdImgsUrl4" id="pdImgsUrl4" placeholder="http://..."
                          v-model="productDetail.imagesUrl[3]" />
                      </div>
                    </div>

                    <div class="col-12">
                      <div class="input-group input-group-sm">
                        <label class="input-group-text" for="pdImgsUrl5"
                        :style="{ background: `url(${productDetail.imagesUrl}) center 75%/100% no-repeat` }"
                        >圖片網址五</label>
                        <input type="text" class="form-control" name="pdImgsUrl5" id="pdImgsUrl5" placeholder="http://..."
                          v-model="productDetail.imagesUrl[4]" />
                      </div>
                    </div>
                  </form>
                </div>
                <div class="modal-footer">
                  {{ msg }}
                  <button type="button" class="btn btn-secondary" data-bs-dismiss="modal" > Close </button>
                  <button type="submit" class="btn btn-primary" form="editProductForm"
                    >Save
                  </button>
                </div>
              </div>
            </div>
          </div>
          <!-- END 彈跳視窗：修改產品資料-->
                    
          <div class="card mb-3">
            <div class="card-header position-relative">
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
                  <div class="pdimg rounded-2 carousel-inner">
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
                  class="pdimg card-img-top primary-image"
                  alt="主圖"
                />
              </template>
              <button type="button" data-bs-toggle="modal" data-bs-target="#editPdModal"
               class="btn btn-primary btn-lg position-absolute top-0 end-0 translate-middle-y"
                > 編輯
              </button>
            </div>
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
#pdImgCaptions .carousel-inner,.pdimg{
  height: 15em;
}
.input-group-text img{
  max-height: 2em;
}
</style>
