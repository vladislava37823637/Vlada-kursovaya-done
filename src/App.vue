<script setup>
import Header from './Components/Header.vue'
import Footer from './Components/Footer.vue'
</script>

<template>
  <div id="app">
    <Header />

    <main>
      <RouterView />
    </main>

    <Footer />
  </div>
</template>

<style>
html {
  scroll-behavior: smooth;
}

* {
  margin: 0;
  box-sizing: border-box;
}

body {
  background: #161616;
  color: #ffffff;
}
main {
  min-height: calc(100vh - 160px); /* чтобы футер не прилипал к середине */
}

</style>

