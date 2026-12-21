<script setup>
import HelloWorld from './components/HelloWorld.vue'
import Login from './components/Login.vue'
</script>

<template>
  <div class="bg-dark-subtle min-vh-100">
    <header class="container-fluid pt-5">
      <div class="row justify-content-center">
        <div class="col d-flex pb-3"><img alt="Vue logo" class=" mx-auto" src="./assets/logo.svg" width="125" height="125" /></div>
        <div class="col-12">
          <HelloWorld msg="嗨～這是任務二" />
        </div>
      </div>
    </header>
    <main>
      <login />
    </main>
  </div>
</template>

<style scoped>

</style>
