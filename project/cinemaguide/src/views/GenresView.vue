<script setup lang="ts">
import { onMounted } from "vue";
import { useGenresStore } from "../stores/genres";
import GenreCard from "../components/GenreCard.vue";

const genresStore = useGenresStore();

onMounted(() => genresStore.loadGenres());
</script>

<template>
  <div class="genres-page">
    <h1>Жанры фильмов</h1>
    <div class="genres-list">
      <GenreCard
        v-for="genre in genresStore.genres"
        :key="genre.name"
        :genre="genre"
      />
    </div>
  </div>
</template>

<style scoped>
.genres-page {
  margin-bottom: 160px;
}

.genres-list {
  display: grid;
  grid-template-columns: repeat(4, 290px);
  gap: 64px 40px;
}

h1 {
  text-align: left;
  font-weight: 700;
  font-size: 48px;
  line-height: 117%;
  color: #fff;
  margin: 0 0 64px;
}

@media (max-width: 375px) {
  .genres-list {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  h1 {
    font-size: 24px;
    line-height: 133%;
    margin: 0 0 40px;
  }

  .genres-page {
    margin-bottom: 40px;
  }
}
</style>
