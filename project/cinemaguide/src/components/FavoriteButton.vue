<script setup lang="ts">
import { computed, ref } from "vue";
import { useFavoriteStore } from "../stores/favorites";
import { useAuthStore } from "../stores/auth";
import AuthModal from "./AuthModal.vue";

const props = defineProps<{ movieId: number }>();

const favoritesStore = useFavoriteStore();
const authStore = useAuthStore();
const showAuthModal = ref(false);

const isFavorite = computed(() =>
  favoritesStore.checkIsFavorite(props.movieId)
);

const toggleFavorite = async () => {
  if (!authStore.isAuthenticated) {
    showAuthModal.value = true;
    return;
  }
  if (isFavorite.value) {
    await favoritesStore.removeFavorite(props.movieId);
  } else {
    await favoritesStore.addFavorite(props.movieId);
  }
};
</script>

<template>
  <button
    @click="toggleFavorite"
    class="favorite-btn"
    :class="{ active: isFavorite }"
    :title="isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'"
  >
    <svg
      viewBox="0 0 20 19"
      fill="none"
      stroke="currentColor"
      
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14.5 0C17.5376 0 20 2.5 20 6C20 13 12.5 17 10 18.5C7.5 17 0 13 0 6C0 2.5 2.5 0 5.5 0C7.35997 0 9 1 10 2C11 1 12.64 0 14.5 0Z"
        fill="currentColor"
      />
    </svg>
  </button>

  <AuthModal
    v-if="showAuthModal"
    :show="showAuthModal"
    @close="showAuthModal = false"
  />
</template>

<style scoped>
.favorite-btn {
  background-color: #393b3c;
  border: 1px solid rgba(0, 0, 0, 0.4);
  padding: 16px 22px;
  border-radius: 28px;
  cursor: pointer;
  color: transparent;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.favorite-btn svg {
  width: 24px;
  height: 24px;
  stroke: #fff;
}

.favorite-btn:hover svg {
  stroke: #b4a9ff;
}

.favorite-btn.active svg path {
  stroke: #b4a9ff;
  color: #b4a9ff;
}

.favorite-btn.active:hover {
  color: #b4a9ff;
  stroke: #b4a9ff;
}

button {
  background: violet;
  color: white;
  padding: 10px;
  border-radius: 8px;
}

@media (max-width: 375px) {
  .favorite-btn {
    padding: 16px 0;
  }
}
</style>
