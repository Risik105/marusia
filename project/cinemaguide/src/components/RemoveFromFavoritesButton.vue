<script setup lang="ts">
import { useFavoriteStore } from "../stores/favorites";

const props = defineProps<{
  movieId: number;
}>();

const favoritesStore = useFavoriteStore();

const remove = async () => {
  await favoritesStore.removeFavorite(props.movieId);
};
</script>

<template>
  <button class="remove-fav-btn" title="Удалить из избранного" @click="remove">
    <svg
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

<style scoped>
.remove-fav-btn {
  position: absolute;
  top: -20px;
  right: -20px;
  width: 40px;
  height: 40px;
  border-radius: 30px;
  color: black;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  z-index: 10;
  border: none;
}

.remove-fav-btn svg {
    width: 18px;
    height: 18px;
}

.remove-fav-btn:hover {
  background-color: #fff;
  opacity: 1;
}

@media(max-width: 375px) {
  .remove-fav-btn {
    display: none;
  }
}
</style>