<template>
    <section class="burgers">
      <h2>Популярные бургеры</h2>
      <div class="burgers-grid">
        <div class="burger-card" v-for="burger in burgers" :key="burger.id" @click="openBurger(burger)">
            <div class="burger-img">
                <img :src="burger.image" :alt="burger.name" />
            </div>
            <div class="burger-title">{{ burger.name }}</div>
            <div class="burger-desc">{{ burger.description }}</div>
            <button class="order-btn" @click="orderBurger(burger)">Заказать</button>
        </div>
      </div>
    </section>
    <section class="promo-section" id="promo">
      <h2 class="promo-title">Акции</h2>
      <h3 class="promo-subtitle">УСПЕЙ ЗАКАЗАТЬ ДО ПЯТНИЦЫ!</h3>

      
      <div class="promo-cards">
        <div class="promo-card" v-for="item in promo" :key="item.id">
          <img :src="item.image" class="promo-img" />

          <h3 class="promo-name">{{ item.name }}</h3>
          <p class="promo-price">{{ item.price }} Р</p>

          <div class="promo-comp-title">состав</div>
          <p class="promo-comp">{{ item.comp }}</p>

          <router-link to="/product"><button class="promo-btn">ВЫБРАТЬ</button></router-link>
        </div>
      </div>
    </section>
</template>


<script>
export default {
  components: ' MainCard }',
    data() {
        return {
            burgers: [
                { id: 1, name: 'Чеддер КИНГ', description: 'Двойной сыр, сочная котлета, бекон, майонез', image: '/assets/images/Chedder.png' },
                { id: 2, name: 'Острый Техас', description: 'Пикантный бургер с перцем халапеньо, BBQ соус', image: '/assets/images/Texac.png' }
            ],
            promo: [
                {
                  id: 1,
                  name: "ГАМБУРГЕР",
                  price: 99,
                  comp: "ЗЕЛЕНЫЙ ПЕРЕЦ, РУМЯНАЯ БУЛОЧКА\n\nБулочка для гамбургера с кунжутом(55 гр), котлета из говядины HAMBURGER, огурцы маринованные, кетчуп томатный, горчица",
                  image: "/assets/images/Gumburger.png"
                },
                {
                  id: 2,
                  name: "ЗЕЛЕНЫЙ ФРЕШ",
                  price: 52,
                  comp: "ЗЕЛЕНАЯ БУЛОЧКА, ЧЕСНОЧНЫЙ СОУС\n\nБулочка, котлета из говядины, томаты, лук, салат, перец халапеньо и острый соус.",
                  image: "/assets/images/Green.png"
                },
                {
                  id: 3,
                  name: "ПИНК",
                  price: 299,
                  comp: "СЫР, ОГУРЧИКИ, РОЗОВАЯ БУЛОЧКА\n\nПинк – растительная котлета на насыщенно-розовой булочке, свежайшие листья мяты и кинзы, мусс из копчёной груши и капусты кимчи.",
                  image: "/assets/images/Pink.png"
                }
            ],
        }
    },
  methods: {
    openBurger(burger) {
      this.$router.push(`/burger/${burger.id}`);
    }
  }
};
</script>

<style scoped>
.burgers {
  padding: 50px 10%;
  font-family: 'Roboto', 'sans-serif';
}

.burgers h2 {
  font-size: 40px;
  font-family: 'Sansation', 'sans-serif';
  margin-bottom: 50px;
}

.burgers-grid {
  display: flex;
  gap: 50px;
  justify-content: center;
}

.burger-card:hover {
  transform: translateY(-10px);
}

.burger-card {
  background: #1a1a1a;
  border-radius: 25px;
  width: 100%;
  height: 650px; 
  display: flex;
  flex-direction: column;
  justify-content: space-between; 
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}


.burger-img {
  border-radius: 25px 25px 0px 0px;
  flex: 1; 
  display: flex;
  justify-content: center;
  align-items: center;
  background: #111111;
}

.burger-img img {
  border-radius: 25px 25px 0px 0px;
  width: 100%;
  height: 100%;
  object-fit: cover; 
}

.burger-title {
  font-size: 40px;
  font-weight: bold;
  margin-bottom: 10px;
  margin-top: 10px;
  text-align: center;
}

.burger-desc {
  font-size: 24px;
  opacity: 0.8;
  margin-bottom: 20px;
  text-align: center;
}

.order-btn {
  background: #d7261e;
  border: none;
  padding: 10px 0; 
  width: 300px;      
  border-radius: 15px;
  cursor: pointer;
  color: white;
  font-size: 32px;
  margin: 0 auto;   
  display: block;
  margin-bottom: 20px;
}

.order-btn:hover {
  background: #b81f18;
}

/* ------- АКЦИИ ------- */

.promo-section {
  padding: 40px 10%;
  color: white;
  font-family: 'Sansation', sans-serif;
  text-align: center;
}

.promo-title {
  font-size: 44px;
  margin-bottom: 10px;
}

.promo-subtitle {
  font-size: 28px;
  margin-bottom: 40px;
}

.promo-cards {
  display: flex;
  justify-content: space-between;
  gap: 30px;
}

.promo-card {
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  background: #1a1a1a;
  padding: 25px;
  border-radius: 12px;
  width: 32%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.promo-card:hover {
  transform: translateY(-10px);
}

.promo-img {
  width: 430px;
  margin-bottom: 15px;
}

.promo-name {
  font-size: 30px;
  font-weight: 700;
  margin-bottom: 5px;
}

.promo-price {
  color: #FFE34F;
  font-size: 30px;
  margin-bottom: 20px;
}

.promo-comp-title {
  font-size: 30px;
  text-transform: lowercase;
  margin-bottom: 10px;
}

.promo-comp {
  font-size: 20px;
  opacity: 0.85;
  white-space: pre-line;
  margin-bottom: 20px;
}

.promo-btn {
  background: #d7261e;
  border: none;
  padding: 12px 40px;
  border-radius: 15px;
  color: white;
  font-size: 20px;
  cursor: pointer;
  margin-top: auto;
}

.promo-btn:hover {
  background: #b71f18;
}
</style>