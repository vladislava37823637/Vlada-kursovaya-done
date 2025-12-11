<template>
    <section id="contacts">
      <div class="contact-container">
        <h2>Связаться с нами</h2>
        
        <div v-if="showThankYou" class="thank-you-popup">
          <div class="popup-content">
            <h3>Спасибо,ваша заявка отправлена!</h3>
            <p>Ответим вам в течение часа</p>
            <button @click="showThankYou = false" class="popup-close-btn">Продолжить</button>
          </div>
        </div>

        <form @submit.prevent="submitForm">
         
          <div class="input-group">
            <input 
              type="text" 
              placeholder="Имя" 
              v-model="formData.name"
            />
            <span v-if="errors.name" class="error-text">{{ errors.name }}</span>
          </div>

          <div class="input-group">
            <input 
              type="email" 
              placeholder="Почта" 
              v-model="formData.email"
            />
            <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
          </div>

          <!-- Сообщение -->
          <div class="input-group">
            <input 
              type="text" 
              placeholder="Сообщение" 
              class="message-input"
              v-model="formData.message"
            />
            <span v-if="errors.message" class="error-text">{{ errors.message }}</span>
          </div>

          <!-- Кнопка отправки -->
          <button 
            type="submit" 
            class="send-btn"
            :disabled="isSubmitting"
          >
            {{ isSubmitting ? 'Отправка...' : 'Отправить' }}
          </button>
        </form>
        <div v-if="showThankYou" class="thank-you-popup">
          <div class="popup-content">
            <h3>Спасибо, ваша заявка отправлена!</h3>
            <p>Ответим вам в течение часа</p>
            <button @click="showThankYou = false" class="popup-close-btn">Продолжить</button>
          </div>
        </div>
      </div>
    </section>
</template>

<script>
export default {
  name: 'Contacts',
  data() {
    return {
      formData: {
        name: '',
        email: '',
        message: ''
      },
      errors: {
        name: '',
        email: '',
        message: ''
      },
      isSubmitting: false,
      showThankYou: false
    }
  },
  methods: {
    // Валидация формы
    validateForm() {
      this.errors = { name: '', email: '', message: '' };
      let isValid = true;

      // Имя обязательно
      if (!this.formData.name.trim()) {
        this.errors.name = 'Введите имя';
        isValid = false;
      }

      // Email обязательно и корректный
      if (!this.formData.email.trim()) {
        this.errors.email = 'Введите email';
        isValid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.formData.email)) {
        this.errors.email = 'Введите корректный email';
        isValid = false;
      }

      // Сообщение
      if (!this.formData.message.trim()) {
        this.errors.message = 'Введите сообщение';
        isValid = false;
      } else if (this.formData.message.length < 5) {
        this.errors.message = 'Сообщение должно быть не менее 5 символов';
        isValid = false;
      }

      return isValid;
    },

    // Отправка формы
    async submitForm() {
      if (!this.validateForm()) return;

      this.isSubmitting = true;

      try {
        // Имитация отправки (можно заменить на реальный API)
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Показ попапа
        this.showThankYou = true;

        // Очистка формы
        this.formData = { name: '', email: '', message: '' };
        this.errors = { name: '', email: '', message: '' };

      } catch (error) {
        console.error('Ошибка отправки:', error);
        alert('Произошла ошибка при отправке. Попробуйте снова.');
      } finally {
        this.isSubmitting = false;
      }
    }
  }
}
</script>


<style scoped>
/* ------- Форма обратной связи ------- */

.contact-container {
  background: url('/assets/images/background.png') center / cover no-repeat;
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px;
  border-radius: 15px;
  margin-bottom: 100px;
  margin-top: 50px;
  position: relative;
}

.contact-container h2 {
  font-size: 40px;
  font-family: 'Sansation', sans-serif;
  margin-bottom: 30px;
  text-align: center;
}

.input-group {
  margin-bottom: 18px;
  position: relative;
}

.contact-container form input {
  width: 100%;
  background: rgba(255, 255, 255, 0.85);
  border: 2px solid transparent;
  border-radius: 15px;
  padding: 14px;
  font-size: 16px;
  box-sizing: border-box;
  transition: all 0.3s ease;
}

.contact-container form input:focus {
  outline: none;
  border-color: #4a90e2;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.2);
}

.message-input {
  height: 120px;
}

.error-text {
  color: #e74c3c;
  font-size: 14px;
  margin-top: 5px;
  display: block;
  margin-left: 10px;
  font-weight: 500;
}

.send-btn {
  background: #d7261e;
  border: none;
  padding: 14px 45px;
  border-radius: 15px;
  cursor: pointer;
  color: white;
  font-size: 22px;
  display: block;
  margin: 15px auto 0;
  transition: all 0.3s ease;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.send-btn:hover:not(:disabled) {
  background: #b81f18;
  transform: translateY(-3px);
  box-shadow: 0 5px 15px rgba(183, 31, 24, 0.3);
}

.send-btn:disabled {
  background: #95a5a6;
  cursor: not-allowed;
  transform: none;
  box-shadow: none;
}

.thank-you-popup {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.75);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.popup-content {
  background: white;
  padding: 50px 40px;
  border-radius: 15px;
  text-align: center;
  max-width: 450px;
  width: 90%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
  border: 1px solid #e0e0e0;
}

.popup-content h3 {
  color: #333;
  font-size: 32px;
  margin-bottom: 20px;
  font-family: 'Sansation', sans-serif;
  font-weight: 700; /* Жирный текст */
  text-align: center;
  line-height: 1.2;
}

.popup-content p {
  color: #666;
  font-size: 20px;
  margin-bottom: 35px;
  line-height: 1.4;
  text-align: center;
}

.popup-close-btn {
  background: #d7261e; 
  color: white;
  border: none;
  padding: 14px 50px;
  border-radius: 10px;
  font-size: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 600;
  min-width: 150px;
  letter-spacing: 0.5px;
}

.popup-close-btn:hover {
  background: #d7261e;
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(52, 152, 219, 0.3);
}
</style>