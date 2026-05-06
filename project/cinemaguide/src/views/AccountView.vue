<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useAuthStore } from "../stores/auth";
import { useFavoriteStore } from "../stores/favorites";
import { useRouter } from "vue-router";
import FavoriteMovieCard from "../components/FavoriteMovieCard.vue";

const authStore = useAuthStore();
const favoritesStore = useFavoriteStore();
const router = useRouter();

const activeTab = ref<"favorites" | "settings">("favorites");

onMounted(() => favoritesStore.loadFavorites());

const fullName = computed(() => {
  const name = authStore.profile?.name || "-";
  const surname = authStore.profile?.surname || "-";
  return [name, surname].filter(Boolean).join(" ") || "-";
});

const initials = computed(() => {
  const name = authStore.profile?.name || "";
  const surname = authStore.profile?.surname || "";

  const firstNameLetter = name.charAt(0).toUpperCase();
  const firstSurnameLetter = surname.charAt(0).toUpperCase();

  return firstNameLetter + firstSurnameLetter || "?";
});

const handleLogout = async () => {
  await authStore.signOut();
  router.push({ name: "home" });
};
</script>

<template>
  <div class="account-page">
    <h1>Мой аккаунт</h1>
    <div class="account-tabs">
      <button
        class="tab-button"
        :class="{ active: activeTab === 'favorites' }"
        @click="activeTab = 'favorites'"
      >
        <svg
          width="20"
          height="19"
          viewBox="0 0 20 19"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M14.5 0C17.5376 0 20 2.5 20 6C20 13 12.5 17 10 18.5C7.5 17 0 13 0 6C0 2.5 2.5 0 5.5 0C7.35997 0 9 1 10 2C11 1 12.64 0 14.5 0ZM10.9339 15.6038C11.8155 15.0485 12.61 14.4955 13.3549 13.9029C16.3337 11.533 18 8.9435 18 6C18 3.64076 16.463 2 14.5 2C13.4241 2 12.2593 2.56911 11.4142 3.41421L10 4.82843L8.5858 3.41421C7.74068 2.56911 6.5759 2 5.5 2C3.55906 2 2 3.6565 2 6C2 8.9435 3.66627 11.533 6.64514 13.9029C7.39 14.4955 8.1845 15.0485 9.0661 15.6038C9.3646 15.7919 9.6611 15.9729 10 16.1752C10.3389 15.9729 10.6354 15.7919 10.9339 15.6038Z"
            fill="white"
          />
        </svg>
        <span class="tab-button__text desktop">Избранные фильмы</span>
        <span class="tab-button__text mobile">Избранное</span>
      </button>
      <button
        class="tab-button"
        :class="{ active: activeTab === 'settings' }"
        @click="activeTab = 'settings'"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22H18C18 18.6863 15.3137 16 12 16C8.68629 16 6 18.6863 6 22H4ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM12 11C14.21 11 16 9.21 16 7C16 4.79 14.21 3 12 3C9.79 3 8 4.79 8 7C8 9.21 9.79 11 12 11Z"
            fill="white"
          />
        </svg>
        <span class="tab-button__text desktop">Настройка аккаунта</span>
        <span class="tab-button__text mobile">Настройки</span>
      </button>
    </div>

    <div class="tab-content">
      <div v-if="activeTab === 'favorites'">
        <div v-if="favoritesStore.favorites.length === 0" class="empty-message">
          У вас пока нет избранных фильмов
        </div>
        <div v-else class="favorites-list">
          <FavoriteMovieCard
            v-for="movie in favoritesStore.favorites"
            :key="movie.id"
            :movie="movie"
          />
        </div>
      </div>

      <div v-else-if="activeTab === 'settings'">
        <div class="profile-info">
          <div class="profile-info__item">
            <div class="avatar">
              {{ initials }}
            </div>
            <span class="profile-info__name-title">Имя Фамилия</span>
            <span class="profile-info__fullname">{{ fullName }}</span>
          </div>
          <div class="profile-info__item">
            <div class="avatar">
              <svg
                width="22"
                height="18"
                viewBox="0 0 22 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M21 0C21.5523 0 22 0.44772 22 1V17.0066C22 17.5552 21.5447 18 21.0082 18H2.9918C2.44405 18 2 17.5551 2 17.0066V16H20V4.3L12 11.5L2 2.5V1C2 0.44772 2.44772 0 3 0H21ZM8 12V14H0V12H8ZM5 7V9H0V7H5ZM19.5659 2H4.43414L12 8.8093L19.5659 2Z"
                  fill="white"
                />
              </svg>
            </div>
            <span class="profile-info__name-title">Электронная почта</span>
            <span>{{ authStore.profile?.email || "-" }}</span>
          </div>
        </div>
        <div class="actions">
          <button class="logout-button blue-btn" @click="handleLogout">
            Выйти из аккаунта
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.account-page {
  display: flex;
  flex-direction: column;
  gap: 64px;
  padding-bottom: 160px;
}

.account-tabs {
  display: flex;
  gap: 64px;
}

.tab-content {
  display: flex;
  flex-direction: column;
}

.tab-button {
  font-weight: 400;
  font-size: 24px;
  line-height: 133%;
  color: #fff;
  background-color: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
}

.tab-button::before {
  content: "";
  display: block;
  width: 100%;
  height: 100%;
  position: absolute;
  border-bottom: 1.5px solid transparent;
  padding-bottom: 8px;
}

.tab-button.active::before {
  border-color: #dc5dfc;
}

.tab-button:hover::before {
  border-color: #dc5dfc;
}

.favorites-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 64px 40px;
  margin-bottom: -100px;
  padding-bottom: 100px;
}

h1 {
  text-align: left;
  margin: 0;
  font-weight: 700;
  font-size: 48px;
  line-height: 117%;
  color: #fff;
}

.avatar {
  grid-row: 1 / 3;
  padding: 14px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 30px;
  font-weight: 700;
  font-size: 24px;
  line-height: 133%;
  color: #fff;
}

.profile-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  margin: 0 0 64px;
  gap: 40px;
}

.profile-info__item {
  display: grid;
  grid-template-columns: 60px 1fr;
  align-items: center;
  height: 60px;
  column-gap: 16px;
}

.profile-info__fullname {
  grid-column: -2 / -1;
}

.actions {
  text-align: left;
}

.logout-button {
  padding: 16px 48px;
}

.mobile {
  display: none;
}

@media (max-width: 375px) {
  .account-page {
    padding: 16px 0 0;
    gap: 40px;
  }

  .account-tabs {
    gap: 24px;
  }

  h1 {
    font-size: 24px;
    line-height: 133%;
  }

  .mobile {
    display: block;
  }

  .desktop {
    display: none;
  }

  .favorites-list {
    display: flex;
    justify-content: flex-start;
    flex-wrap: nowrap;
    margin: 0 -20px;
    padding: 0 20px;
    overflow: auto;
    gap: 40px;
    box-sizing: border-box;
    width: 375px;
  }

  .profile-info__item {
    grid-template-columns: 48px 1fr;
    height: 48px;
  }

  .avatar {
    padding: 8px;
  }

  .profile-info {
    margin: 0 0 40px;
  }

  .profile-info__name-title {
    font-size: 14px;
    line-height: 143%;
    color: rgba(255, 255, 255, 0.5);
    text-align: left;
  }

  .profile-info__fullname {
    font-size: 18px;
    line-height: 133%;
  }

  .logout-button {
    width: 100%;
  }

  .tab-button.active {
    position: relative;
    border: none;
  }

  .tab-button.active::before {
    content: "";
    display: block;
    width: 100%;
    height: 100%;
    border-bottom: 1.5px solid #dc5dfc;
    padding: 0 0 8px;
    position: absolute;
  }
}
</style>