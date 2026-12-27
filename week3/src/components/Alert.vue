<script setup>
defineProps({
  msgT: {
    // type: [String,Object],
    required: true,
  },
  msg: {
    // type: [String,Object],
    required: true,
  },
  css: {
    // type: String,
    required: true,
  },
})
</script>

<template>
  <div
    class="alert alert-success"
    :class="{'alert-danger' : css}"
    role="alert"
  >
    <h4 class="alert-heading">{{ msgT }}</h4>
    <p>{{msg}}</p>
  </div>
</template>