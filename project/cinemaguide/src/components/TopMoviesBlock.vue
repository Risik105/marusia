<script setup lang="ts">
import type { Movie } from "../types";

const props = defineProps<{ movies: Movie[] }>();
</script>

<template>
  <div class="top-block">
    <h2 class="top-block__title">Топ-10 фильмов</h2>

    <div class="top-list">
      <div
        v-for="(movie, index) in props.movies"
        :key="movie.id"
        class="top-item"
      >
        <router-link :to="`/movies/${movie.id}`" class="poster-link">
          <div class="rank-badge">
            {{ index + 1 }}
          </div>

          <img
            :src="movie.posterUrl"
            :alt="movie.title"
            class="poster"
            loading="lazy"
          />
        </router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.top-block {
  margin: 0 0 120px;
}

.top-block__title {
  margin-bottom: 24px;
  text-align: left;
  margin: 0 0 64px;
  font-weight: 700;
  font-size: 40px;
  line-height: 120%;
  color: #fff;
}

.top-list {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 64px 40px;
  justify-content: center;
}

.top-item {
  position: relative;
  width: 100%;
  max-width: 224px;
}

.poster-link {
  display: block;
  height: 100%;
  text-decoration: none;
  position: relative;
}

.poster {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 0 80px 0 rgba(255, 255, 255, 0.33);
}

.rank-badge {
  position: absolute;
  top: -12px;
  left: -12px;
  width: 62px;
  height: 48px;
  background: #fff;
  color: #6a5dc2;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50px;
  z-index: 2;
  font-weight: 700;
  font-size: 24px;
  line-height: 133%;
}

@media(max-width: 375px) {
  .top-block {
    padding: 32px 0 0 0;
    margin: 0 0 32px;
  }

  .top-block__title {
    margin: 0 0 28px;
    font-size: 24px;
    line-height: 133%;
  }

  .top-list {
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

  .top-item {
    height: 100%;
  }

  .poster {
    width: 224px;
    height: 336px;
    box-shadow: none;
  }
}
</style>
