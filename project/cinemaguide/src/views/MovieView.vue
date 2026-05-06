<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import { useRoute } from "vue-router";
import { useMoviesStore } from "../stores/movies";
import TrailerModal from "../components/TrailerModal.vue";
import type { Movie } from "../types";
import FavoriteButton from "../components/FavoriteButton.vue";
import TrailerButton from "../components/TrailerButton.vue";
import RatingBadge from "../components/RatingBadge.vue";

const route = useRoute();
const moviesStore = useMoviesStore();
const movie = ref<Movie | null>(null);
const showTrailer = ref(false);

onMounted(async () => {
  const id = Number(route.params.id);
  movie.value = await moviesStore.fetchMovieDetails(id);
});

const toggleTrailer = () => {
  showTrailer.value = !showTrailer.value;
};

const runtime = computed(() => {
  const min = movie.value?.runtime;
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
});

const genresStr = computed(() => movie.value?.genres?.join(", ") || "-");

const formatMoney = (value: number | null | undefined): string => {
  if (value == null || value <= 0) return "-";

  const num = Number(value);
  if (isNaN(num) || num <= 0) {
    return "-";
  }

  return num.toLocaleString('en-US') + " $";
};
</script>

<template>
  <div v-if="movie" class="movie-page">
    <div class="movie-page__top">
      <div class="movie-page__wrapper">
        <div class="movie-page__top-meta">
          <span class="rating">
            <RatingBadge :rating="movie.tmdbRating" size="medium" />
          </span>

          <span class="year meta-data">{{ movie.releaseYear }}</span>

          <span class="genres meta-data">{{ genresStr }}</span>

          <span class="duration meta-data">{{ runtime }}</span>
        </div>

        <div class="movie-page__main">
          <h1 class="movie-page__main-title">{{ movie.title }}</h1>
          <p class="movie-page__main-descr">{{ movie.plot }}</p>
        </div>

        <div class="buttons">
          <TrailerButton
            :trailer-url="movie.trailerUrl"
            button-text="Трейлер"
          />
          <FavoriteButton :movie-id="movie.id" />
        </div>
      </div>
      <img :src="movie.posterUrl" alt="Постер" />
    </div>

    <TrailerModal
      v-if="showTrailer"
      :url="movie.trailerUrl"
      @close="toggleTrailer"
    />

    <div class="movie-details">
      <h2 class="movie-details__title">О фильме</h2>

      <dl class="details-list">
        <div class="detail-item">
          <dt>Язык оригинала</dt>
          <span class="separator"></span>
          <dd>{{ movie.language || "-" }}</dd>
        </div>

        <div class="detail-item">
          <dt>Бюджет</dt>
          <span class="separator"></span>
          <dd>{{ formatMoney(movie.budget) || "-" }}</dd>
        </div>

        <div class="detail-item">
          <dt>Выручка</dt>
          <span class="separator"></span>
          <dd>{{ formatMoney(movie.revenue) || "-" }}</dd>
        </div>

        <div class="detail-item">
          <dt>Режиссёр</dt>
          <span class="separator"></span>
          <dd>{{ movie.director || "-" }}</dd>
        </div>

        <div class="detail-item">
          <dt>Продакшен</dt>
          <span class="separator"></span>
          <dd>{{ movie.production || "-" }}</dd>
        </div>

        <div class="detail-item">
          <dt>Награды</dt>
          <span class="separator"></span>
          <dd>{{ movie.awardsSummary || "-" }}</dd>
        </div>
      </dl>
    </div>
  </div>
  <div v-else>Загрузка...</div>
</template>

<style scoped>
.movie-page {
  text-align: left;
  display: flex;
  flex-direction: column;
}

.movie-page__top {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  align-items: center;
}

.movie-page__top-meta {
  display: flex;
  gap: 16px;
  align-items: center;
  margin: 0 0 16px;
}

.meta-data {
  font-weight: 400;
  font-size: 18px;
  line-height: 133%;
  color: rgba(255, 255, 255, 0.7);
}

.movie-page__main-title {
  font-weight: 700;
  font-size: 48px;
  line-height: 117%;
  color: #fff;
  margin: 0 0 16px;
}

.movie-page__main-descr {
  margin: 0 0 60px;
  font-weight: 400;
  font-size: 24px;
  line-height: 133%;
  color: rgba(255, 255, 255, 0.7);
}

.movie-details {
  padding: 40px 0 0;
}

.movie-details__title {
  margin: 0 0 64px;
  font-weight: 700;
  font-size: 40px;
  line-height: 120%;
  color: #fff;
}

.details-list {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 50%;
}

.detail-item {
  display: grid;
  grid-template-columns: 120px 1fr 1fr;
  gap: 8px;
}

.separator {
  border-bottom: 1px dashed rgba(255, 255, 255, 0.5);
  margin-bottom: 6px;
}

dd {
  margin: 0;
}

.buttons {
  display: flex;
  gap: 16px;
  height: 56px;
}

img {
  width: 680px;
  height: 552px;
  border-radius: 16px;
  object-fit: contain;
}

@media (max-width: 375px) {
  .movie-page__top {
    display: flex;
    flex-direction: column-reverse;
    gap: 24px;
  }

  .movie-page__top-meta {
    margin: 0 0 12px;
  }

  .movie-page__main-title {
    font-size: 24px;
    line-height: 133%;
    margin: 0 0 12px;
  }

  .movie-page__main-descr {
    font-size: 18px;
    margin: 0 0 32px;
  }

  img {
    width: 334px;
    height: 260px;
  }

  .meta-data {
    font-size: 14px;
    line-height: 143%;
  }

  .buttons {
    display: grid;
    grid-template-columns: 1fr 68px;
  }

  .movie-details {
    padding: 32px 0 0;
    margin: 0 0 32px;
  }

  .movie-details__title {
    font-size: 24px;
    line-height: 133%;
    margin: 0 0 40px;
  }

  .details-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
    max-width: 100%;
  }

  .detail-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  dt {
    font-weight: 400;
    font-size: 14px;
    line-height: 143%;
    color: rgba(255, 255, 255, 0.5);
  }

  dd {
    font-weight: 400;
    font-size: 18px;
    line-height: 133%;
  }

  .separator {
    display: none;
  }
}
</style>
