<template>
  <footer class="footer">
    <div class="footer-container">
      
      <div class="footer-column">
        <div class="footer-title">Телефон:</div>
        <div class="footer-text">+7(924) 301-62-54</div>
      </div>

      <div class="footer-column">
        <div class="footer-title">E-mail:</div>
        <div class="footer-text">crazyburgervdk@mail.com</div>
      </div>

      <div class="footer-column">
        <div class="footer-title">Адрес:</div>
        <div class="footer-text">г. Владивосток, ул. Шепеткова 14</div>
      </div>

      <div class="footer-column">
        <div class="footer-title work-title">Режим работы:</div>
        <div class="footer-text work-text">
          пн - пт с 8:00 до 23:00 сб-вс(Выходной)
        </div>
      </div>

      <div class="footer-socials">
        <a href="https://vk.com/club234373639"><img src="/assets/icons/VK.svg" alt="VK" class="vk"/></a>
        <a href="https://chat.whatsapp.com/JtPMpccmxA1EydIB6UVUQ3?mode=hqrt1"><img src="/assets/icons/WA.svg" alt="WhatsApp" class="wa"/></a>
        <a href="https://t.me/crazyberger"><img src="/assets/icons/TG.svg" alt="Telegram" class="TG"/></a>
      </div>

    </div>
  </footer>
</template>


<script>
export default {
  name: "Footer",
};
</script>


<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Roboto&display=swap');

.footer {
  width: 100%;
  background: #000;
  padding: 40px 0;
  color: white;
  font-family: 'Roboto', sans-serif;
}

.footer-container {
  margin: 0 auto;
  padding: 0 60px;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  align-items: center;
  text-align: center; 
}

.footer-column {
  display: flex;
  flex-direction: column;
  align-items: center;  
  justify-content: center;
  gap: 6px;
}

.footer-socials {
  display: flex;
  justify-content: center; 
  gap: 25px;
}

.footer-title {
  font-size: 22px;
  opacity: 0.9;
}

.footer-text {
  font-size: 22px;
  opacity: 1;
}

.work-title,
.work-text {
  text-align: center;
}


.footer-socials img {
  cursor: pointer;
  transition: 0.2s ease;
}

.TG{
  width: 40px;
}

.wa{
  width: 45px;
}

.vk {
  width: 50px;
}

.footer-socials img:hover {
  opacity: 0.7;
}
</style>

