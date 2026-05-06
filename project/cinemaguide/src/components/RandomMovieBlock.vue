<script setup lang="ts">
import { computed } from "vue";
import type { Movie } from "../types";
import FavoriteButton from "./FavoriteButton.vue";
import TrailerButton from "./TrailerButton.vue";
import RatingBadge from "./RatingBadge.vue";

const props = defineProps<{ movie: Movie | null }>();
const emit = defineEmits(["refresh"]);

const year = computed(() => props.movie?.releaseYear || "-");
const runtime = computed(() => {
  const min = props.movie?.runtime;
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
const genres = computed(() => props.movie?.genres?.join(", ") || "-");
</script>

<template>
  <div v-if="props.movie" class="random-block">
    <div class="random-block__wrapper">
      <div class="meta">
        <span class="rating">
          <RatingBadge :rating="props.movie?.tmdbRating" size="medium" />
        </span>
        <span class="year meta-data">{{ year }}</span>
        <div class="genres meta-data">{{ genres }}</div>
        <span class="duration meta-data">{{ runtime }}</span>
      </div>

      <div class="main-data">
        <h3 class="main-data__title">{{ props.movie.title }}</h3>

        <p class="main-data__descr">{{ props.movie.plot.slice(0, 100) }}...</p>
      </div>

      <div class="buttons">
        <TrailerButton :trailer-url="props.movie?.trailerUrl" />
        <div class="buttons__wrapper">
          <router-link
            :to="`/movies/${props.movie.id}`"
            class="movie-details-btn"
          >
            <span class="movie-details-btn__text"> О фильме </span>
          </router-link>
          <FavoriteButton :movie-id="props.movie.id" />
          <button @click="emit('refresh')" class="another-film__btn">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 2C12.7486 2 15.1749 3.38626 16.6156 5.5H14V7.5H20V1.5H18V3.99936C16.1762 1.57166 13.2724 0 10 0C4.47715 0 0 4.47715 0 10H2C2 5.58172 5.58172 2 10 2ZM18 10C18 14.4183 14.4183 18 10 18C7.25144 18 4.82508 16.6137 3.38443 14.5H6V12.5H0V18.5H2V16.0006C3.82381 18.4283 6.72764 20 10 20C15.5228 20 20 15.5228 20 10H18Z"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <img :src="props.movie.posterUrl" alt="Постер" />
  </div>
  <div v-else>Загрузка...</div>
</template>

<style scoped>
.random-block {
  margin-bottom: 20px;
  text-align: left;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  align-items: center;
  margin: 0 0 43px;
}

.random-block__wrapper {
  display: flex;
  flex-direction: column;
}

.meta {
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

.main-data__title {
  font-weight: 700;
  font-size: 48px;
  line-height: 117%;
  color: #fff;
  margin: 0 0 16px;
}

.main-data {
  margin: 0 0 60px;
}

.movie-details-btn {
  display: block;
  padding: 16px 0;
  width: 183px;
  text-align: center;
  border: 1px solid rgba(0, 0, 0, 0.4);
  border-radius: 28px;
  background-color: #393b3c;
  font-weight: 700;
  font-size: 18px;
  line-height: 133%;
  color: #fff;
}

.movie-details-btn:hover {
  background-color: #747474;
  color: rgba(255, 255, 255, 0.5);
}

.movie-details-btn:focus-visible {
  background-color: #747474;
  color: rgba(255, 255, 255, 0.5);
  outline: none;
}

.main-data__descr {
  margin: 0;
  font-weight: 400;
  font-size: 24px;
  line-height: 133%;
  color: rgba(255, 255, 255, 0.7);
}

img {
  width: 680px;
  height: 552px;
  border-radius: 16px;
  object-fit: contain;
}

.buttons {
  display: flex;
  gap: 16px;
  height: 56px;
}

.buttons__wrapper {
  display: flex;
  gap: 16px;
  height: 100%;
}

.another-film__btn {
  color: #fff;
  background-color: #393b3c;
  border: 1px solid rgba(0, 0, 0, 0.4);
  padding: 16px 22px;
  border-radius: 28px;
  cursor: pointer;
  color: #fff;
}

.another-film__btn:hover {
  color: #b4a9ff;
}

@media (max-width: 375px) {
  .random-block {
    display: flex;
    flex-direction: column-reverse;
    margin: 0 0 24px;
  }

  .random-block__wrapper {
    max-width: 100%;
  }

  img {
    width: 338px;
    height: 234px;
    margin-bottom: 24px;
  }

  .meta {
    margin: 0 0 12px;
  }

  .meta-data {
    font-size: 14px;
    line-height: 143%;
  }

  .main-data {
    margin: 0 0 32px;
  }

  .main-data__title {
    font-size: 24px;
    line-height: 133%;
    margin: 0 0 12px;
  }

  .main-data__descr {
    font-size: 18px;
    line-height: 133%;
  }

  .movie-details-btn {
    width: 100%;
  }

  .buttons {
    display: flex;
    flex-direction: column;
    height: 100%;
  }

  .buttons__wrapper {
    display: grid;
    grid-template-columns: 167px 1fr 1fr;
  }

  .another-film__btn {
    padding: 16px 0;
  }
}
</style>