<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useMoviesStore } from "../stores/movies";
import MovieCard from "../components/MovieCard.vue";
import type { Movie } from "../types";

const route = useRoute();
const router = useRouter();
const moviesStore = useMoviesStore();

const movies = ref<Movie[]>([]);
const page = ref(1);
const loading = ref(false);
const hasMore = ref(true);

const lastElement = ref<HTMLElement | null>(null);

const observer = new IntersectionObserver((entries) => {
  if (entries[0]?.isIntersecting && !loading.value && hasMore.value) {
    loadMoreMovies();
  }
});

onMounted(() => {
  if (lastElement.value) observer.observe(lastElement.value);
  loadMoreMovies();
});

onUnmounted(() => {
  if (lastElement.value) observer.unobserve(lastElement.value);
  observer.disconnect();
});

const loadMoreMovies = async () => {
  if (loading.value || !hasMore.value) return;

  loading.value = true;
  try {
    const newMovies = await moviesStore.fetchMoviesByGenre(
      route.params.genre as string,
      page.value
    );

    movies.value = [...movies.value, ...newMovies];
    hasMore.value = newMovies.length === 10;
    page.value += 1;
  } catch (error) {
    console.error("Ошибка загрузки фильмов:", error);
    hasMore.value = false;
  } finally {
    loading.value = false;
  }
};

const goBack = () => {
  router.go(-1);
};

onMounted(loadMoreMovies);
</script>

<template>
  <div class="genre-page">
    <div class="genre-header">
      <button class="back-btn" @click="goBack" aria-label="Назад к жанрам">
        <svg
          class="back-btn-icon"
          viewBox="0 0 13 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.714 10.6066L12.9637 18.8561L10.6067 21.2131L0 10.6066L10.6067 0L12.9637 2.35702L4.714 10.6066Z"
            fill="white"
          />
        </svg>
      </button>
      <h1>{{ route.params.genre }}</h1>
    </div>
    <div class="movies-grid">
      <MovieCard v-for="movie in movies" :key="movie.id" :movie="movie" />
      <div v-if="loading">Загрузка...</div>
      <div ref="lastElementRef" style="height: 1px" />
    </div>

    <div class="load-more-container" v-if="hasMore">
      <button
        class="load-more-btn blue-btn"
        @click="loadMoreMovies"
        :disabled="loading"
      >
        {{ loading ? "Загрузка" : "Показать ещё" }}
      </button>
    </div>

    <div v-if="!hasMore && movies.length > 0" class="end-message">
      Больше фильмов этого жанра нет
    </div>
  </div>
</template>

<style scoped>
.genre-page {
  margin-bottom: 160px;
}

.genre-header {
  margin: 0 0 64px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.back-btn {
  border: none;
  background-color: transparent;
  padding: 10px 14px;
  cursor: pointer;
}

h1 {
  text-align: left;
  font-weight: 700;
  font-size: 48px;
  line-height: 117%;
  color: #fff;
  margin: 8px 0;
}

.movies-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 64px 40px;
}

.back-btn-icon {
  width: 13px;
  height: 22px;
}

.load-more-btn {
  padding: 16px 48px;
}

@media (max-width: 375px) {
  .movies-grid {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  h1 {
    font-size: 24px;
    line-height: 133%;
    margin: 0;
  }

  .genre-page {
    margin: 0 0 40px;
  }

  .genre-header {
    gap: 8px;
    margin: 0 0 40px;
  }

  .back-btn {
    padding: 7px 10px;
  }

  .back-btn-icon {
    width: 11px;
    height: 17px;
  }

  .load-more-btn {
    width: 100%;
    background-color: #6a5dc2;
  }
}
</style>