<script setup>
import HelloWorld from './components/HelloWorld.vue'
import ShowProductsList from './components/ShowProductsList.vue'
</script>

<template>
  <div class="bg-dark text-light min-vh-100">
    <header class="container-fluid pt-5">
      <img alt="Vue logo" class="logo" src="./assets/logo.svg" width="125" height="125" />
      <div class="wrapper">
        <HelloWorld msg="嗨～這是任務一" />
      </div>
    </header>
    <main>
      <ShowProductsList />
    </main>
  </div>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
