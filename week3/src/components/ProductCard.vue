<script setup>
import{ref}from 'vue';
defineProps({
    pd:{
        default:{
            category   : "冰箱貼",
            content    : "內容...",
            description: "商品描述...",
            id         : "-P9vsd4dAUhFsGqS9KEW",
            imageUrl   : "https://myship.7-11.com.tw/i/cgdm/GM2606120944105/2606121212790045.jpg",
            imagesUrl  : ['https://myship.7-11.com.tw/i/cgdm/GM2606120944105/2606121212790828.jpg',
                'https://myship.7-11.com.tw/i/cgdm/GM2606120944105/2606121212790858.jpg',
                'https://myship.7-11.com.tw/i/cgdm/GM2606120944105/2606121212790862.jpg',
                'https://myship.7-11.com.tw/i/cgdm/GM2606120944105/2606121212790859.jpg',
                'https://myship.7-11.com.tw/i/cgdm/GM2606120944105/2606121212761999.jpg'],
            is_enabled  : 1,
            num         : 1,
            origin_price: 300,
            price       : 28,
            title       : "胖豹甜點",
            unit        : "顆",
        }
    },
})
</script>
<template>
    <div class="card mb-3" >
        <div class="card-header">
            <div class="row justify-between align-items-center">
                <h3 class="card-title col-10 fs-2">{{pd.title}}
                    <span class="badge rounded-pill text-bg-primary fs-6" >{{pd.category}}</span >
                </h3>
                <button type="button" data-bs-toggle="button" aria-pressed="false" autocomplete="off"
                    class="btn btn-primary col-2"
                > 修改
                </button>
            </div>
        </div>
        <div class="row g-0">
            <div class="col-md-4" style="max-height: 250px;">
                <div id="pdImgCarousel" class="carousel slide w-100 h-100 object-fit-cover" data-bs-ride="carousel">
                    
                    <ol class="carousel-indicators list-unstyled">
                        <li
                            class="active"
                            data-bs-target="#pdImgCarousel"
                            data-bs-slide-to="0"
                            aria-current="true"
                            aria-label="First slide"
                        ></li>
                        <template v-for="(img,index) in pd.imagesUrl" :key="index">
                            <li
                                data-bs-target="#pdImgCarousel"
                                :data-bs-slide-to="index + 1"
                                :aria-label="`side${index+1}`"
                            ></li>
                        </template>
                    </ol>
                    <div class="carousel-inner w-100 h-100 object-fit-cover" role="listbox">
                        <div class="carousel-item active">
                            <img class="img-fluid w-100 h-100 object-fit-cover"
                                :src="pd?.imageUrl"
                                :alt="`圖：${pd.title}`"
                        </div>
                        <template v-for="(urls,index) in pd.imagesUrl" :key="index">
                            <div class="carousel-item">
                                <img class="img-fluid w-100 h-100 object-fit-cover"
                                    :src="urls"
                                    :alt="`圖：${pd.title}${index+1}`"
                                    :key="index"
                                />
                            </div>
                        </template>                        
                    </div>
                    <button
                        class="carousel-control-prev"
                        type="button"
                        data-bs-target="#pdImgCarousel"
                        data-bs-slide="prev"
                    >
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Previous</span>
                    </button>
                    <button
                        class="carousel-control-next"
                        type="button"
                        data-bs-target="#pdImgCarousel"
                        data-bs-slide="next"
                    >
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Next</span>
                    </button>
                </div>
                
            </div>
            <div class="col-md-8 border-top">
                <div class="card-body">
                    <p class="card-text">  <small class="text-body-secondary" >{{pd.description}}</small > </p>
                    <p class="card-text"> {{pd.content}} </p>
                    <p class="card-text">
                       <strong class="text-danger fs-2">${{pd.price}}</strong>
                       <del class="text-secondary ps-3">{{pd.origin_price}}</del>
                       元/{{pd.unit}}
                    </p>
                </div>
            </div>
        </div>
        <div class="card-footer">
            <!-- <p>{{ }}</p> -->
        </div>
    </div>
    
</template>
<style scoped>
</style>