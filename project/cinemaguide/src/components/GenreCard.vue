<script setup lang="ts">
import { ref, onMounted } from 'vue';
import type { Genre } from "../types";
import { useMoviesStore } from '../stores/movies';

const props = defineProps<{ genre: Genre }>();

const posterUrl = ref<string>('');
const loading = ref(true);

const moviesStore = useMoviesStore();

onMounted(async () => {
  try {
    const movies = await moviesStore.fetchMoviesByGenre(props.genre.name, 1, 1);
    if (movies.length > 0) {
      const firstMovie = movies[0];
      if (firstMovie) {
        posterUrl.value = firstMovie.posterUrl;
      }
    }
  } catch (err) {
    console.error(`Не удалось загрузить постер для жанра ${props.genre.name}`, err);
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <router-link :to="`/genres/${props.genre.name}`" class="genre-card">
    <div class="genre-poster-wrapper">
      <img v-if="posterUrl" :src="posterUrl" :alt="`Постер фильма в жанре ${props.genre.name}`"
      class="genre-poster"
      />
      <div v-else-if="loading" class="placeholder loading">Загрузка...</div>
      <div v-else class="placeholder">Нет постера</div>
    </div>
    <h3 class="genre-card__title">{{ props.genre.name }}</h3>
  </router-link>
</template>

<style scoped>
.genre-card {
  text-decoration: none;
  position: relative;
  overflow: hidden;
  border-radius: 24px;
  box-shadow: 0 0 80px 0 rgba(255, 255, 255, 0.33);
  border: 1px solid rgba(255, 255, 255, 0.25);
  text-align: center;
  height: 304px;
}

.genre-card__title {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  padding-top: 22px;
  padding-bottom: 30px;
  background: #0a0b0b;
  margin: 0;
}

.genre-poster-wrapper {
  width: 290px;
  height: 100%;
}

.genre-poster {
  width: 100%;
  height: 100%;
  object-fit: inherit;
}

.placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

h3 {
  font-weight: 700;
  font-size: 24px;
  line-height: 133%;
  text-align: center;
  color: #fff;
}

@media(max-width: 375px) {
  .genre-poster-wrapper {
    width: 100%;
  }
}
</style>
