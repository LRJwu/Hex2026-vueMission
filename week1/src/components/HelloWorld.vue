<script setup>
defineProps({
  msg: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div class="greetings text-center">
    <h1 class="green">{{ msg }}</h1>
    <h3>
      本次作業使用：
      <br>
      <a href="https://getbootstrap.com/5.3" target="_blank" rel="noopener">bootstrap 5</a> +
      <a href="https://vite.dev/" target="_blank" rel="noopener">Vite</a> +
      <a href="https://vuejs.org/" target="_blank" rel="noopener">Vue 3</a>.
    </h3>
    <p>並使用 Vue CLI 建立專案，並使用單檔元件 (Single File Component) 的方式撰寫</p>
  </div>
</template>

<style scoped>
h1 {
  font-weight: 500;
  font-size: 2.6rem;
  position: relative;
  top: -10px;
}

h3 {
  font-size: 1.2rem;
}
</style>
