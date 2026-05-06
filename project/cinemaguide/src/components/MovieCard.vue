<script setup lang="ts">
import type { Movie } from "../types";

const props = defineProps<{ movie: Movie }>();
</script>

<template>
  <div class="movie-card">
    <router-link :to="`/movies/${props.movie.id}`">
      <img :src="props.movie.posterUrl" alt="Постер" />
    </router-link>
  </div>
</template>

<style scoped>
.movie-card {
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 16px;
  box-shadow: 0 0 80px 0 rgba(255, 255, 255, 0.33);
  overflow: hidden;
}

img {
  width: 100%;
  height: 100%;
}

@media(max-width: 375px) {
  .movie-card {
    height: 502px;
  }
}
</style>