<script setup lang="ts">
import { ref, onMounted, watch } from "vue";
import { RouterView } from "vue-router";
import { useAuthStore } from "./stores/auth";
import { useGenresStore } from "./stores/genres";
import { useMoviesStore } from "./stores/movies";
import AuthModal from "./components/AuthModal.vue";
import { useRouter } from "vue-router";
import AppLogoDark from "./components/icons/AppLogoDark.vue";
import { debounce } from "./utils/debounce";
import type { Movie } from "./types";
import RatingBadge from "./components/RatingBadge.vue";

const authStore = useAuthStore();
const genresStore = useGenresStore();
const moviesStore = useMoviesStore();
const router = useRouter();

const showAuthModal = ref(false);
const searchQuery = ref("");
const searchResults = ref<Movie[]>([]);
const showSearchDropdown = ref(false);
const showMobileSearch = ref(false);
const loadingSearch = ref(false);

const formatRuntime = (min: number | null | undefined): string => {
  if (!min || min <= 0) return "-";

  if (min < 60) {
    return `${min} мин`;
  }

  const hours = Math.floor(min / 60);
  const remainingMins = min % 60;

  if (remainingMins === 0) {
    return `${hours} ч`;
  }

  return `${hours} ч ${remainingMins} мин`;
};

const performSearch = debounce(async (query: string) => {
  if (query.trim().length < 2) {
    searchResults.value = [];
    showSearchDropdown.value = false;
    return;
  }

  loadingSearch.value = true;
  try {
    const results = await moviesStore.searchMovies(query.trim(), 1, 10);
    searchResults.value = results;
    showSearchDropdown.value = results.length > 0;
  } catch (err) {
    console.error(err);
    searchResults.value = [];
  } finally {
    loadingSearch.value = false;
  }
}, 400);

watch(searchQuery, (newQuery) => {
  performSearch(newQuery);
});

const onPosterError = (event: Event) => {
  (event.target as HTMLImageElement).src = '/placeholder-poster.jpg';
};

const goToMovie = (id: number) => {
  router.push(`/movies/${id}`);
  searchQuery.value = "";
  showSearchDropdown.value = false;
};

onMounted(async () => {
  await authStore.loadProfile();
  await genresStore.loadGenres();
});

const toggleAuthModal = () => {
  showAuthModal.value = !showAuthModal.value;
};

const clearSearch = () => {
  searchQuery.value = "";
  searchResults.value = [];
  showSearchDropdown.value = false;
};
</script>

<template>
  <header class="header">
    <nav>
      <router-link to="/">
        <AppLogoDark class="header-logo" width="200" height="56" />
      </router-link>
      <div class="header-middle">
        <router-link to="/" class="header__item header__item-main"
          >Главная</router-link
        >
        <router-link to="/genres" class="header__item header__item-genres">
          <span class="header__item-text">Жанры</span>
          <svg
            class="header__item-icon"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 11.5C4.51472 11.5 2.5 9.48528 2.5 7C2.5 4.51472 4.51472 2.5 7 2.5C9.48528 2.5 11.5 4.51472 11.5 7C11.5 9.48528 9.48528 11.5 7 11.5ZM7 21.5C4.51472 21.5 2.5 19.4853 2.5 17C2.5 14.5147 4.51472 12.5 7 12.5C9.48528 12.5 11.5 14.5147 11.5 17C11.5 19.4853 9.48528 21.5 7 21.5ZM17 11.5C14.5147 11.5 12.5 9.48528 12.5 7C12.5 4.51472 14.5147 2.5 17 2.5C19.4853 2.5 21.5 4.51472 21.5 7C21.5 9.48528 19.4853 11.5 17 11.5ZM17 21.5C14.5147 21.5 12.5 19.4853 12.5 17C12.5 14.5147 14.5147 12.5 17 12.5C19.4853 12.5 21.5 14.5147 21.5 17C21.5 19.4853 19.4853 21.5 17 21.5ZM7 9.5C8.38071 9.5 9.5 8.38071 9.5 7C9.5 5.61929 8.38071 4.5 7 4.5C5.61929 4.5 4.5 5.61929 4.5 7C4.5 8.38071 5.61929 9.5 7 9.5ZM7 19.5C8.38071 19.5 9.5 18.3807 9.5 17C9.5 15.6193 8.38071 14.5 7 14.5C5.61929 14.5 4.5 15.6193 4.5 17C4.5 18.3807 5.61929 19.5 7 19.5ZM17 9.5C18.3807 9.5 19.5 8.38071 19.5 7C19.5 5.61929 18.3807 4.5 17 4.5C15.6193 4.5 14.5 5.61929 14.5 7C14.5 8.38071 15.6193 9.5 17 9.5ZM17 19.5C18.3807 19.5 19.5 18.3807 19.5 17C19.5 15.6193 18.3807 14.5 17 14.5C15.6193 14.5 14.5 15.6193 14.5 17C14.5 18.3807 15.6193 19.5 17 19.5Z"
              fill="white"
            />
          </svg>
        </router-link>

        <button
          class="header__search-button"
          @click="showMobileSearch = !showMobileSearch"
        >
          <svg
            viewBox="0 0 21 21"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16.031 14.6168L20.3137 18.8995L18.8995 20.3137L14.6168 16.031C13.0769 17.263 11.124 18 9 18C4.032 18 0 13.968 0 9C0 4.032 4.032 0 9 0C13.968 0 18 4.032 18 9C18 11.124 17.263 13.0769 16.031 14.6168ZM14.0247 13.8748C15.2475 12.6146 16 10.8956 16 9C16 5.1325 12.8675 2 9 2C5.1325 2 2 5.1325 2 9C2 12.8675 5.1325 16 9 16C10.8956 16 12.6146 15.2475 13.8748 14.0247L14.0247 13.8748Z"
              fill="white"
            />
          </svg>
        </button>

        <div class="search-overlay" :class="{ 'search-overlay--visible': showMobileSearch }" @click.self="showMobileSearch = false">
          <div
            class="search-container"
            @click.stop
            :class="{ 'search-container--visible': showMobileSearch }"
          >
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Поиск"
              @focus="showSearchDropdown = searchResults.length > 0"
              class="search-input"
            />
            <svg
              class="search-input__icon"
              width="21"
              height="21"
              viewBox="0 0 21 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16.031 14.6168L20.3137 18.8995L18.8995 20.3137L14.6168 16.031C13.0769 17.263 11.124 18 9 18C4.032 18 0 13.968 0 9C0 4.032 4.032 0 9 0C13.968 0 18 4.032 18 9C18 11.124 17.263 13.0769 16.031 14.6168ZM14.0247 13.8748C15.2475 12.6146 16 10.8956 16 9C16 5.1325 12.8675 2 9 2C5.1325 2 2 5.1325 2 9C2 12.8675 5.1325 16 9 16C10.8956 16 12.6146 15.2475 13.8748 14.0247L14.0247 13.8748Z"
                fill="white"
                fill-opacity="0.5"
              />
            </svg>
            <button
              v-if="searchQuery.trim().length > 0"
              class="search__button"
              @click="clearSearch"
              type="button"
              aria-label="Очистить поле"
            >
              <svg
                class="search__button-icon"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z"
                  fill="currentColor"
                />
              </svg>
            </button>

            <div v-if="showSearchDropdown" class="search-dropdown" @click.stop>
              <div v-if="loadingSearch" class="search-loading">Загрузка...</div>

              <div v-else-if="searchResults.length === 0" class="search-empty">
                Ничего не найдено
              </div>

              <div v-else class="search-results-list">
                <div
                  v-for="movie in searchResults"
                  :key="movie.id"
                  class="search-result-item"
                  @click="goToMovie(movie.id)"
                >
                  <img
                    :src="movie.posterUrl"
                    alt="Постер"
                    class="result-poster"
                    @error="onPosterError"
                  />
                  <div class="result-info">
                    <div class="result-meta">
                      <span class="rating">
                        <RatingBadge :rating="movie.tmdbRating" size="small" />
                      </span>
                      <span>{{ movie.releaseYear }}</span>
                      <span>{{ movie.genres?.join(", ") || "-" }}</span>
                      <span>{{ formatRuntime(movie.runtime) }}</span>
                    </div>
                    <h4 class="result-title">{{ movie.title }}</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="right-auth">
          <button
            @click="toggleAuthModal"
            v-if="!authStore.isAuthenticated"
            class="header__item header__item-login"
          >
            <span class="header__item-text">Войти</span>
            <svg
              class="header__item-icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22H18C18 18.6863 15.3137 16 12 16C8.68629 16 6 18.6863 6 22H4ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM12 11C14.21 11 16 9.21 16 7C16 4.79 14.21 3 12 3C9.79 3 8 4.79 8 7C8 9.21 9.79 11 12 11Z"
                fill="white"
              />
            </svg>
          </button>
          <router-link v-else to="/account" class="header__item">
            <span class="header__item-text">{{
              authStore.profile?.surname
            }}</span>
            <svg
              class="header__item-icon"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22H18C18 18.6863 15.3137 16 12 16C8.68629 16 6 18.6863 6 22H4ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM12 11C14.21 11 16 9.21 16 7C16 4.79 14.21 3 12 3C9.79 3 8 4.79 8 7C8 9.21 9.79 11 12 11Z"
                fill="white"
              />
            </svg>
          </router-link>
        </div>
      </div>
    </nav>
  </header>

  <main>
    <RouterView />
  </main>

  <footer
    class="footer"
    :class="{ 'footer--overlaps-favorites': $route.name === 'account' }"
  >
    <div class="footer-container">
      <div class="footer-content">
        <div class="footer-socials">
          <a
            class="social-item"
            href="https://vk.com/marusiaproject"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="VK"
          >
            <svg
              class="social-icon vk"
              viewBox="0 0 19 11"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M18.2795 0.699502C18.4182 0.30493 18.2795 0.0179495 17.6649 0.0179495H15.6228C15.1073 0.0179495 14.8694 0.269031 14.7306 0.538115C14.7306 0.538115 13.6798 2.8339 12.2127 4.32255C11.7369 4.75302 11.5188 4.89651 11.2611 4.89651C11.1223 4.89651 10.9439 4.75302 10.9439 4.35845V0.681552C10.9439 0.215235 10.7853 0 10.3491 0H7.13733C6.82011 0 6.62187 0.215235 6.62187 0.430471C6.62187 0.878891 7.3554 0.986482 7.43471 2.24199V4.96826C7.43471 5.56017 7.31578 5.66776 7.05802 5.66776C6.36412 5.66776 4.67893 3.35402 3.66781 0.717451C3.46951 0.197286 3.27128 0 2.75583 0H0.693898C0.0991342 0 0 0.251134 0 0.520165C0 1.00443 0.693898 3.44371 3.2316 6.67219C4.91685 8.87828 7.31578 10.0621 9.4768 10.0621C10.7853 10.0621 10.9439 9.79302 10.9439 9.34465V7.67662C10.9439 7.1385 11.0628 7.04886 11.4792 7.04886C11.7766 7.04886 12.3119 7.1923 13.5212 8.25053C14.909 9.50604 15.147 10.08 15.9202 10.08H17.9623C18.557 10.08 18.8346 9.81097 18.676 9.29081C18.4975 8.77069 17.8235 8.0174 16.9511 7.12056C16.4753 6.61839 15.7616 6.06238 15.5435 5.7933C15.2461 5.43463 15.3254 5.29113 15.5435 4.96826C15.5237 4.96826 18.0217 1.77568 18.2795 0.699502Z"
                fill="currentColor"
                fill-opacity="0.8"
              />
            </svg>
          </a>
          <a
            class="social-item"
            href="https://www.youtube.com/@marusiaproject/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YT"
          >
            <svg
              class="social-icon yt"
              viewBox="0 0 16 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.681 0.329597C14.3419 0.510956 14.8624 1.04533 15.039 1.72393C15.36 2.95382 15.36 5.52 15.36 5.52C15.36 5.52 15.36 8.08609 15.039 9.31607C14.8624 9.99467 14.3419 10.529 13.681 10.7105C12.4832 11.04 7.68 11.04 7.68 11.04C7.68 11.04 2.87677 11.04 1.67895 10.7105C1.01804 10.529 0.497542 9.99467 0.320902 9.31607C0 8.08609 0 5.52 0 5.52C0 5.52 0 2.95382 0.320902 1.72393C0.497542 1.04533 1.01804 0.510956 1.67895 0.329597C2.87677 0 7.68 0 7.68 0C7.68 0 12.4832 0 13.681 0.329597ZM6.23997 3.36023V8.16023L10.08 5.76033L6.23997 3.36023Z"
                fill="currentColor"
                fill-opacity="0.8"
              />
            </svg>
          </a>
          <a
            class="social-item"
            href="https://ok.ru/group/56253920968860"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="OK"
          >
            <svg
              class="social-icon ok"
              viewBox="0 0 11 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.24714 12.9023L9.90059 15.464C10.4442 15.9876 10.4442 16.838 9.90059 17.3622C9.35757 17.8863 8.47745 17.8863 7.935 17.3622L5.32614 14.8449L2.71955 17.3622C2.44776 17.624 2.09162 17.755 1.73548 17.755C1.3799 17.755 1.02433 17.624 0.752539 17.3622C0.209523 16.838 0.209523 15.9881 0.751971 15.464L3.4057 12.9023C2.43952 12.6899 1.50771 12.3203 0.649445 11.8006C-7.1612e-05 11.4052 -0.195182 10.577 0.214067 9.94953C0.622181 9.32118 1.48044 9.13202 2.13109 9.52734C4.07425 10.7073 6.57746 10.7075 8.52175 9.52734C9.1724 9.13202 10.0304 9.32118 10.4393 9.94953C10.8486 10.5765 10.6529 11.4052 10.0034 11.8006C9.14514 12.3209 8.21332 12.6899 7.24714 12.9023Z"
                fill="currentColor"
                fill-opacity="0.8"
              />
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M0.568359 4.58207C0.568359 7.10805 2.69725 9.16277 5.31492 9.16277C7.93315 9.16277 10.0615 7.10805 10.0615 4.58207C10.0615 2.05527 7.93315 0 5.31492 0C2.69725 0 0.568359 2.05527 0.568359 4.58207ZM7.28015 4.58158C7.28015 3.53544 6.3986 2.68477 5.31484 2.68477C4.23193 2.68477 3.34953 3.53544 3.34953 4.58158C3.34953 5.6269 4.23193 6.47812 5.31484 6.47812C6.3986 6.47812 7.28015 5.6269 7.28015 4.58158Z"
                fill="currentColor"
                fill-opacity="0.8"
              />
            </svg>
          </a>
          <a
            class="social-item"
            href="https://t.me/capsula_VK"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TG"
          >
            <svg
              class="social-icon tg"
              viewBox="0 0 17 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0.248522 6.33899C1.93187 5.41175 3.81095 4.63787 5.56667 3.86003C8.58719 2.58599 11.6197 1.33403 14.6828 0.168471C15.2788 -0.0301292 16.3496 -0.224349 16.4546 0.658851C16.3972 1.90901 16.1606 3.15185 15.9984 4.39469C15.5866 7.12781 15.1107 9.85157 14.6466 12.5757C14.4867 13.4831 13.35 13.9528 12.6227 13.3721C10.8748 12.1915 9.11339 11.0223 7.38779 9.81425C6.82253 9.23987 7.34669 8.41505 7.85153 8.00489C9.29117 6.58613 10.8179 5.38073 12.1823 3.88865C12.5504 2.99987 11.4629 3.74891 11.1043 3.97841C9.13337 5.33657 7.21073 6.77765 5.13281 7.97129C4.07141 8.55557 2.83433 8.05625 1.77341 7.73021C0.822158 7.33637 -0.571774 6.93959 0.248426 6.33905L0.248522 6.33899Z"
                fill="currentColor"
                fill-opacity="0.8"
              />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </footer>

  <AuthModal
    v-if="showAuthModal"
    :show="showAuthModal"
    @close="toggleAuthModal"
  />
</template>

<style scoped>
.header {
  padding: 32px 0;
  width: 100%;
  margin: 0 0 32px;
}

.header-middle {
  display: flex;
  gap: 40px;
  align-items: center;
}

.header__item {
  font-weight: 400;
  font-size: 24px;
  line-height: 133%;
  color: #fff;
  position: relative;
}

.header__item:hover::before {
  content: "";
  width: 100%;
  border-bottom: 1.5px solid #dc5dfc;
  padding-bottom: 8px;
  color: #fff;
  display: block;
  position: absolute;
  height: 100%;
}

.header__item-icon {
  display: none;
}

.header__search-button {
  display: none;
}

.search-container {
  position: relative;
  width: 655px;
  height: 48px;
  display: flex;
}

.search-input {
  width: 100%;
  outline: none;
  border: none;
  border-radius: 8px;
  padding: 12px 16px 12px 52px;
}

.search-input__icon {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 16px;
}

.right-auth {
  margin-left: 40px;
}

.search__button {
  position: absolute;
  right: 16px;
  top: 12px;
  cursor: pointer;
}

.search__button-icon {
  color: rgba(255, 255, 255, 0.5);
}

.search-dropdown {
  position: absolute;
  right: 0;
  top: 60px;
  width: 559px;
  max-height: 476px;
  display: flex;
  flex-direction: column;
  overflow-y: scroll;
  background-color: #393b3c;
  border-radius: 8px;
  z-index: 100;
}

.search-results-list {
  padding: 8px;
}

.search-result-item {
  display: flex;
  align-items: center;
  padding: 20px 8px;
  gap: 16px;
  cursor: pointer;
}

.search-result-item:hover {
  outline: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 6px;
}

.search-result-item:focus-visible {
  outline: 1px solid rgba(255, 255, 255, 0.5);
  border-radius: 6px;
  border: none;
}

nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

button {
  padding: 0;
  margin: 0;
  background-color: transparent;
  border: none;
}

.result-meta {
  display: flex;
  gap: 12px;
  align-items: center;
}

.result-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.result-poster {
  width: 40px;
  height: 52px;
}

.result-title {
  margin: 0;
}

.footer {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-top: auto;
}

.footer--overlaps-favorites {
  position: fixed;
  bottom: 0;
  left: 0;
  z-index: 15;
  background: linear-gradient(to top, #0a0c10, #1a1f2e, #121826);
  width: 100%;
}

.footer--overlaps-favorites .footer-container {
  padding: 0 80px;
}

.footer-socials {
  display: flex;
  align-items: center;
  gap: 24px;
}

.social-item {
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.8);
  width: 36px;
  height: 36px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

.social-item:hover {
  border-color: #dc5dfc;
}

.social-icon {
  color: #fff;
}

.social-item:hover .social-icon {
  color: #dc5dfc;
}

.vk {
  width: 19px;
  height: 11px;
}

.yt {
  width: 16px;
  height: 12px;
}

.ok {
  width: 11px;
  height: 18px;
}

.tg {
  width: 17px;
  height: 14px;
}

@media (max-width: 375px) {
  .header {
    padding: 16px 0;
    margin: 0;
  }

  .header__item:hover::before {
    display: none;
  }

  .header__item-main {
    display: none;
  }

  .header__item-text {
    display: none;
  }

  .header__item-icon {
    display: block;
    width: 24px;
    height: 24px;
  }

  .right-auth {
    height: 24px;
    margin: 0;
  }

  .header-middle {
    gap: 20px;
  }

  .header__search-button {
    display: block;
    width: 24px;
    height: 24px;
  }

  .search-overlay {
    display: none;
  }

  .search-overlay--visible {
    position: fixed;
    display: flex;
    min-height: 100vh;
    flex-direction: column;
    top: 0;
    left: 0;
    z-index: 100;
    width: 100%;
    background-color: rgba(0, 0, 0, 0.5);
  }

  .search-container {
    display: none;
  }

  .search-container--visible {
    display: flex;
    width: 335px;
    position: absolute;
    left: 20px;
    z-index: 20;
    top: 16px;
  }

  .search-dropdown {
    width: 335px;
  }

  .search-results-list {
    display: flex;
    padding: 24px 20px;
    gap: 16px;
  }

  .search-result-item {
    flex-direction: column;
    align-items: flex-start;
    padding: 0;
    min-width: 220px;
  }

  .result-info {
    gap: 8px;
  }

  .result-meta {
    flex-wrap: wrap;
  }

  .result-poster {
    width: 158px;
    height: 206px;
  }

  .footer {
    height: 84px;
    justify-content: flex-start;
  }

  .social-item {
    width: 24px;
    height: 24px;
  }

  .vk {
    width: 12px;
    height: 7px;
  }

  .yt {
    width: 10px;
    height: 8px;
  }

  .ok {
    width: 7px;
    height: 11px;
  }

  .tg {
    width: 11px;
    height: 9px;
  }

  .footer--overlaps-favorites {
    background: inherit;
  }

  .footer--overlaps-favorites .footer-container {
    padding: 0 20px;
  }
}
</style>
