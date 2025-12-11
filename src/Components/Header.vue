<template>
  <header class="header">
    <router-link to="/"><div class="logo"><img src="/assets/icons/Logo.svg" alt=""></div></router-link>
    <nav class="nav">
      <router-link to="/menu">Меню</router-link>
      <a href="/#promo">Акции</a>
      <a href="/#contacts">Контакты</a>
    </nav>
  </header>
</template>

<script>
export default {
    name: 'Header',
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Roboto&display=swap');
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 10%;
  background: #000;
  font-family: 'Roboto', 'sans-serif';
}

.nav a {
  margin-left: 25px;
  text-decoration: none;
  color: white;
  font-size: 20px;
}

.nav a:hover {
  color: #d7261e;
}
</style>
