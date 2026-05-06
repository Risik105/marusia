<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore } from "../stores/auth";
import AppLogoLight from "./icons/AppLogoLight.vue";

const props = defineProps<{ show: boolean }>();
const emit = defineEmits(["close"]);

const authStore = useAuthStore();
const isRegisterMode = ref(false);
const formSubmitted = ref(false);
const registrationSuccess = ref(false);

const formData = ref({
  name: "",
  surname: "",
  email: "",
  password: "",
  confirmPassword: "",
});

const formErrors = ref({
  name: false,
  surname: false,
  email: false,
  password: false,
  confirmPassword: false,
});

const passwordMismatch = ref(false);

const submitForm = async () => {
  formSubmitted.value = true;

  formErrors.value = {
    name: false,
    surname: false,
    email: false,
    password: false,
    confirmPassword: false,
  };
  passwordMismatch.value = false;

  if (!formData.value.email.trim()) {
    formErrors.value.email = true;
  }
  if (!formData.value.password.trim()) {
    formErrors.value.password = true;
  }

  if (isRegisterMode.value) {
    if (!formData.value.name.trim()) {
      formErrors.value.name = true;
    }
    if (!formData.value.surname.trim()) {
      formErrors.value.surname = true;
    }
    if (!formData.value.confirmPassword.trim()) {
      formErrors.value.confirmPassword = true;
    } else if (formData.value.password !== formData.value.confirmPassword) {
      formErrors.value.confirmPassword = true;
      passwordMismatch.value = true;
    }
  }

  if (Object.values(formErrors.value).some(Boolean) || passwordMismatch.value) {
    return;
  }

  try {
    if (isRegisterMode.value) {
      await authStore.signUp(
        formData.value.email,
        formData.value.password,
        formData.value.name,
        formData.value.surname
      );
      registrationSuccess.value = true;
    } else {
      await authStore.signIn(formData.value.email, formData.value.password);
    }

    formData.value = {
      name: "",
      surname: "",
      email: "",
      password: "",
      confirmPassword: "",
    };
    formSubmitted.value = false;
    emit("close");
  } catch (error) {
    console.error("Ошибка авторизации:", error);
  }
};
</script>

<template>
  <teleport to="body">
    <div v-if="props.show" class="modal-overlay">
      <div class="modal-top">
        <template v-if="registrationSuccess">
          <AppLogoLight class="auth-logo" width="156" height="35" />

          <h2>Регистрация завершена</h2>

          <p>Используйте вашу электронную почту для входа</p>

          <button class="auth-login" @click="emit('close')">Войти</button>

          <button class="auth-close" @click="emit('close')"></button>
        </template>

        <template v-else>
          <AppLogoLight class="auth-logo" width="156" height="35" />
          <div class="modal-content">
            <form @submit.prevent="submitForm" class="modal-content__form">
              <div
                v-if="isRegisterMode"
                class="modal-content__form-item"
                :class="{ error: formSubmitted && formErrors.name }"
              >
                <input
                  class="modal-content__form-input"
                  v-model="formData.name"
                  placeholder="Имя"
                  :class="{ 'error-input': formSubmitted && formErrors.name }"
                />
                <svg
                  class="modal-content__form-icon"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22H18C18 18.6863 15.3137 16 12 16C8.68629 16 6 18.6863 6 22H4ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM12 11C14.21 11 16 9.21 16 7C16 4.79 14.21 3 12 3C9.79 3 8 4.79 8 7C8 9.21 9.79 11 12 11Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div
                v-if="isRegisterMode"
                class="modal-content__form-item"
                :class="{ error: formSubmitted && formErrors.surname }"
              >
                <input
                  class="modal-content__form-input"
                  v-model="formData.surname"
                  placeholder="Фамилия"
                  :class="{
                    'error-input': formSubmitted && formErrors.surname,
                  }"
                />
                <svg
                  class="modal-content__form-icon"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22H18C18 18.6863 15.3137 16 12 16C8.68629 16 6 18.6863 6 22H4ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM12 11C14.21 11 16 9.21 16 7C16 4.79 14.21 3 12 3C9.79 3 8 4.79 8 7C8 9.21 9.79 11 12 11Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div
                class="modal-content__form-item"
                :class="{ error: formSubmitted && formErrors.email }"
              >
                <input
                  class="modal-content__form-input"
                  v-model="formData.email"
                  placeholder="Электронная почта"
                  type="email"
                  :class="{ 'error-input': formSubmitted && formErrors.email }"
                />
                <svg
                  class="modal-content__form-icon"
                  width="24"
                  height="24"
                  viewBox="0 0 22 18"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M21 0C21.5523 0 22 0.44772 22 1V17.0066C22 17.5552 21.5447 18 21.0082 18H2.9918C2.44405 18 2 17.5551 2 17.0066V16H20V4.3L12 11.5L2 2.5V1C2 0.44772 2.44772 0 3 0H21ZM8 12V14H0V12H8ZM5 7V9H0V7H5ZM19.5659 2H4.43414L12 8.8093L19.5659 2Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div
                class="modal-content__form-item"
                :class="{ error: formSubmitted && formErrors.password }"
              >
                <input
                  class="modal-content__form-input"
                  v-model="formData.password"
                  placeholder="Пароль"
                  type="password"
                  :class="{
                    'error-input': formSubmitted && formErrors.password,
                  }"
                />
                <svg
                  class="modal-content__form-icon"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12.917 13C12.441 15.8377 9.973 18 7 18C3.68629 18 1 15.3137 1 12C1 8.68629 3.68629 6 7 6C9.973 6 12.441 8.16229 12.917 11H23V13H21V17H19V13H17V17H15V13H12.917ZM7 16C9.20914 16 11 14.2091 11 12C11 9.79086 9.20914 8 7 8C4.79086 8 3 9.79086 3 12C3 14.2091 4.79086 16 7 16Z"
                    fill="currentColor"
                  />
                </svg>
              </div>

              <div
                class="modal-content__form-item"
                :class="{
                  error:
                    (formSubmitted && formErrors.confirmPassword) ||
                    passwordMismatch,
                }"
              >
                <div v-if="isRegisterMode" class="confirm-password-inner">
                  <div class="confirm-password-wrapper">
                    <input
                      class="modal-content__form-input"
                      v-model="formData.confirmPassword"
                      placeholder="Подтвердите пароль"
                      type="password"
                      :class="{
                        'error-input':
                          formSubmitted && formErrors.confirmPassword,
                      }"
                    />
                    <svg
                      class="modal-content__form-icon mismatch"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12.917 13C12.441 15.8377 9.973 18 7 18C3.68629 18 1 15.3137 1 12C1 8.68629 3.68629 6 7 6C9.973 6 12.441 8.16229 12.917 11H23V13H21V17H19V13H17V17H15V13H12.917ZM7 16C9.20914 16 11 14.2091 11 12C11 9.79086 9.20914 8 7 8C4.79086 8 3 9.79086 3 12C3 14.2091 4.79086 16 7 16Z"
                        fill="currentColor"
                      />
                    </svg>
                  </div>
                  <span
                    v-if="formSubmitted && passwordMismatch"
                    class="error-message"
                  >
                    Пароли не совпадают
                  </span>
                </div>
              </div>
              <div class="modal-buttons">
                <button type="submit" class="auth-login blue-btn">
                  {{ isRegisterMode ? "Зарегистрироваться" : "Войти" }}
                </button>
                <button
                  type="button"
                  @click="isRegisterMode = !isRegisterMode"
                  class="auth-register"
                >
                  {{ isRegisterMode ? "Уже есть аккаунт?" : "Регистрация" }}
                </button>
              </div>
            </form>
          </div>
          <button @click="emit('close')" class="auth-close close-btn">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z"
                fill="black"
              />
            </svg>
          </button>
        </template>
      </div>
    </div>
  </teleport>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 20;
}

.modal-top {
  position: relative;
  background: white;
  padding: 64px 40px;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
}

.modal-content {
  display: flex;
  flex-direction: column;
  width: 340px;
}

.modal-content__form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.modal-content__form-item {
  width: 340px;
  display: flex;
  position: relative;
}

.modal-content__form-input {
  width: 100%;
  padding: 16px 16px 16px 54px;
}

.modal-content__form-item:hover .modal-content__form-input {
  border-color: #b4a9ff;
}

.modal-content__form-item:hover .modal-content__form-icon {
  color: #b4a9ff;
}

.modal-content__form-input:focus-visible {
  border-color: #b4a9ff;
}

.modal-content__form-item:focus-within .modal-content__form-icon {
  color: #b4a9ff;
}

.modal-content__form-input:not(:placeholder-shown) {
  color: #000;
}

.modal-content__form-icon {
  position: absolute;
  color: rgba(0, 0, 0, 0.4);
  top: 50%;
  transform: translateY(-50%);
  left: 16px;
}

.modal-content__form-item.error .modal-content__form-icon {
  color: #ff7575;
}

.modal-buttons {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin: 12px 0 0;
}

input {
  background-color: #fff;
  font-weight: 400;
  font-size: 18px;
  line-height: 133%;
  color: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(0, 0, 0, 0.4);
  border-radius: 8px;
  outline: none;
  padding: 16px;
}

.auth-login {
  padding: 15px 0;
}

.auth-register {
  font-weight: 700;
  font-size: 18px;
  line-height: 133%;
  color: #000;
  background-color: transparent;
  border: none;
  cursor: pointer;
}

.confirm-password-wrapper {
  display: flex;
  width: 100%;
  gap: 12px;
  position: relative;
}

.confirm-password-inner {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.error-input {
  border: 1px solid #ff7575 !important;
}

.error-message {
  color: #000;
}

@media(max-width: 375px) {
  .close-btn {
    top: 12px;
    right: 12px;
    padding: 0;
    background-color: transparent;
    border-radius: 0;
    width: 24px;
    height: 24px;
  }

  .modal-top {
    padding: 32px 20px;
    gap: 32px;
    border-radius: 24px;
  }

  .modal-content {
    width: 295px;
  }

  .modal-content__form-item {
    width: 295px;
  }
}
</style>
