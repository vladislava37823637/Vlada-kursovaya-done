<template>
    <section class="top-section">
        <div class="top-content">
            <div class="text-block">
                <div class="title"><h1>Вкусно и быстро</h1></div>
                <div class="subtitle"><h2>Готовим и доставляем быстро</h2></div>

                <div class="features">
                    <div class="feature-item" v-for="item in features" :key="item.text">
                        <img :src="item.icon" alt="иконки" class="feature-icon" />
                        <div class="feature-text">{{ item.text }}</div>
                    </div>
                </div>

                <router-link to="/menu"><button class="menu-btn">Посмотреть меню</button></router-link>
            </div>

            <div class="image-block">
                <img src="/assets/images/MainBurger.png" alt="Бургер" class="top-image" />
            </div>
        </div>
    </section>

    <MainCard />
    <Contacts />
    
</template>

<script>
import Contacts from '../Components/Contacts.vue';
import MainCard from '../Components/MainCard.vue';

export default {
  components: {MainCard, Contacts},
    data() {
        return {
            features: [
                { icon: '/assets/icons/Burger.svg', text: 'Свежие ингредиенты' },
                { icon: '/assets/icons/Delivery.svg', text: 'Доставка за 30 мин' },
                { icon: '/assets/icons/Flame.svg', text: 'Вкусно' },
                { icon: '/assets/icons/Smile.svg', text: '1000+ довольных клиентов' }
            ]
        }
    }
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Sansation&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Roboto&display=swap');



.top-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 50px;
}


.top-image {
  width: 700px;
  height: auto;
  object-fit: contain;
}

.top-section {
  padding: 0px 10%;
  font-family: 'Sansation', 'sans-serif';
}

.title {
  font-size: 46px;
  margin-left: -3px;
}

.subtitle {
  font-size: 36px;
}

.menu-btn {
  background: #d7261e;
  border: none;
  padding: 20px 100px;
  border-radius: 15px;
  margin-top: 40px;
  font-size: 26px;
  cursor: pointer;
  color: #ffff;
}
.menu-btn:hover {
  background: #b81f18;
}


.features {
  display: flex;
  gap: 40px;
  margin-top: 10px;
  align-items: center;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.feature-icon {
  width: 50px; 
  height: 50px;
  margin-bottom: 8px;
}

.feature-text {
  font-size: 14px;
}



</style>
