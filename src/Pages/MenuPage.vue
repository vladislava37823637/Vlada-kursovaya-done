<template>
  <div class="menu-container">
    <h1 class="menu-title">Меню</h1>

    <!-- Табы -->
    <div class="tabs">
      <button
        v-for="tab in tabs"
        :key="tab"
        :class="['tab-btn', { active: activeTab === tab }]"
        @click="activeTab = tab"
      >
        {{ tab }}
      </button>
    </div>

    <!-- Карточки товаров -->
    <div class="cards-grid">
      <div
        class="product-card"
        v-for="item in filteredItems"
        :key="item.id"
      >
        <img :src="item.image" class="product-img" />

        <h3 class="product-title">{{ item.name }}</h3>
        <p class="product-price">{{ item.price }} Р</p>
        <p class="product-desc">{{ item.desc }}</p>

        <button class="order-btn" @click.stop>Заказать</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Menu",
  data() {
    return {
      activeTab: "Комбо",
      tabs: ["Роллы и соусы", "Бургеры", "Комбо", "Напитки"],

      products: [
        // ============================ КОМБО ============================
        {
          id: 1,
          category: "Комбо",
          name: "ШРИМП БОЕВИК",
          price: 533,
          desc: "Сочный говяжий бифштекс с креветками и соусом.",
          image: "/assets/images/Shrimp.png",
        },
        {
          id: 2,
          category: "Комбо",
          name: "ТРОЙНОЙ БИГ М",
          price: 550,
          desc: "Бифштекс из 100% говядины с овощами и луковыми кольцами.",
          image: "/assets/images/BigM.png",
        },
        {
          id: 3,
          category: "Комбо",
          name: "ЧЕРНАЯ ПЯТНИЦА",
          price: 630,
          desc: "Хрустящий картофель, напиток и фирменный соус в комплекте.",
          image: "/assets/images/Black.png",
        },
        {
          id: 4,
          category: "Комбо",
          name: "ГАМБУРГЕР КОМБО",
          price: 149,
          desc: "Котлета из 100% говядины, маринованные огурцы, напиток.",
          image: "/assets/images/GumburgerK.png",
        },
        {
          id: 5,
          category: "Комбо",
          name: "БЕКОНАЙЗЕР КОМБО",
          price: 179,
          desc: "Бургер с беконом и сыром, напиток и картофель.",
          image: "/assets/images/Bekon.png",
        },
        {
          id: 6,
          category: "Комбо",
          name: "ЧИЗБУРГЕР КОМБО",
          price: 179,
          desc: "Чизбургер: 100% говядина, сыр, напиток и картофель.",
          image: "/assets/images/CheeseK.png",
        },

        // ============================ Роллы и соусы ============================
        {
          id: 7,
          category: "Роллы и соусы",
          name: "МОЦАРЕЛА",
          price: 279,
          desc: "Расплавленная моцарела с хрустящей корочкой и овощами.",
          image: "/assets/images/Mozzarela.png",
        },
        {
          id: 8,
          category: "Роллы и соусы",
          name: "Чикен",
          price: 199,
          desc: "Курочка с помидорами черри в хрустящем лаваше.",
          image: "/assets/images/Chiken.png",
        },
        {
          id: 9,
          category: "Роллы и соусы",
          name: "Шаурол",
          price: 179,
          desc: "Ролл с курицей гриль, свежими огурцами и кетчупом.",
          image: "/assets/images/Shaverma.png",
        },
        {
          id: 10,
          category: "Роллы и соусы",
          name: "Воппер",
          price: 229,
          desc: "Бифштекс с помидорами и соусом в лаваше.",
          image: "/assets/images/Vopper.png",
        },
        {
          id: 11,
          category: "Роллы и соусы",
          name: "Кетчуп",
          price: 44,
          desc: "Домашний томатный кетчуп.",
          image: "/assets/images/Ketchup.png",
        },
        {
          id: 12,
          category: "Роллы и соусы",
          name: "Сырный соус",
          price: 44,
          desc: "Кремовый сырный соус.",
          image: "/assets/images/Chesse.png",
        },

        // ============================ Напитки ============================
        {
          id: 13,
          category: "Напитки",
          name: "Клубничный шейк",
          price: 129,
          desc: "Освежающий шейк с клубникой, сливками и молоком.",
          image: "/assets/images/Strawberry.png",
        },
        {
          id: 14,
          category: "Напитки",
          name: "Шоколадный шейк",
          price: 129,
          desc: "Шейк с шоколадом, сливками и шоколадной стружкой.",
          image: "/assets/images/Choco.png",
        },
        {
          id: 15,
          category: "Напитки",
          name: "Lipton",
          price: 149,
          desc: "Зеленый чай Lipton, освежающий и бодрящий.",
          image: "/assets/images/Lipton.png",
        },
        {
          id: 16,
          category: "Напитки",
          name: "Coca-Cola",
          price: 99,
          desc: "Классическая Coca-Cola.",
          image: "/assets/images/CocaCola.png",
        },
        {
          id: 17,
          category: "Напитки",
          name: "Sprite",
          price: 99,
          desc: "Освежающий лимонад.",
          image: "/assets/images/Sprite.png",
        },
        {
          id: 18,
          category: "Напитки",
          name: "Квас",
          price: 69,
          desc: "Традиционный русский квас с кислинкой.",
          image: "/assets/images/Kvas.png",
        },

        // ============================ Бургеры ============================
        {
          id: 19,
          category: "Бургеры",
          name: "Цезарь",
          price: 270,
          desc: "Бургер с курицей, салатом и соусом.",
          image: "/assets/images/Cesar.png",
        },
        {
          id: 20,
          category: "Бургеры",
          name: "Чизбургер",
          price: 59,
          desc: "Классический чизбургер с сыром.",
          image: "/assets/images/CheeseBurg.png",
        },
        {
          id: 21,
          category: "Бургеры",
          name: "Ангус",
          price: 129,
          desc: "Бургер с говядиной Ангус.",
          image: "/assets/images/Angus.png",
        },
        {
          id: 22,
          category: "Бургеры",
          name: "Родео",
          price: 120,
          desc: "Бургер с луковыми кольцами и соусом барбекю.",
          image: "/assets/images/Radeo.png",
        },
        {
          id: 23,
          category: "Бургеры",
          name: "Баварский",
          price: 150,
          desc: "Бургер с сосиской и сыром.",
          image: "/assets/images/Bavarski.png",
        },
        {
          id: 24,
          category: "Бургеры",
          name: "Фиш",
          price: 199,
          desc: "Рыбный бургер с соусом и свежими овощами.",
          image: "/assets/images/Fish.png",
        },
      ],
    };
  },
  computed: {
    filteredItems() {
      return this.products.filter((item) => item.category === this.activeTab);
    },
  },
};
</script>

<style scoped>
.menu-container {
  background: #111;
  color: white;
  min-height: 100vh;
  padding: 20px 10%;
  font-family: "Sansation", sans-serif;
}

.menu-title {
  text-align: center;
  font-size: 40px;
  margin-bottom: 30px;
}

.tabs {
  display: flex;
  justify-content: center;
  gap: 25px;
  margin-bottom: 35px;
}

.tab-btn {
  background: #d7261e;
  border: none;
  padding: 12px 28px;
  font-size: 20px;
  border-radius: 12px;
  color: white;
  cursor: pointer;
  transition: 0.25s;
}

.tab-btn.active {
  background: #ff0000;
  transform: translateY(-2px);
}

.tab-btn:hover {
  background: #b81f18;
}

.cards-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 35px;
}

.product-card:hover {
  transform: translateY(-10px);
}

.product-card {
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  background: #1a1a1a;
  padding: 25px;
  border-radius: 12px;
  cursor: pointer;
}

.product-img {
  width: 360px;
  display: block;
  margin: 0 auto 15px;
}

.product-title {
  font-size: 26px;
  font-weight: bold;
  margin-bottom: 5px;
}

.product-price {
  font-size: 24px;
  color: #f4d700;
  margin-bottom: 15px;
}

.product-desc {
  font-size: 14px;
  opacity: 0.9;
  margin-bottom: 15px;
}

.order-btn {
  background: #d7261e;
  border: none;
  padding: 12px 35px;
  border-radius: 12px;
  color: white;
  font-size: 20px;
  cursor: pointer;
  transition: 0.2s;
}

.order-btn:hover {
  background: #b81f18;
}
</style>
