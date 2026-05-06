<script setup lang="ts">
import type { Movie } from '../types';
import RemoveFromFavoritesButton from './RemoveFromFavoritesButton.vue';

defineProps<{
    movie: Movie;
}>();
</script>

<template>
    <div class="favorite-movie-card">
        <RemoveFromFavoritesButton :movie-id="movie.id" />
        
        <router-link :to="`movies/${movie.id}`" class="card-link">
            <img :src="movie.posterUrl" alt="Постер" class="poster" />
        </router-link>

        
    </div>
</template>

<style scoped>
.favorite-movie-card {
    position: relative;
    background: #1e1e1e;
    outline: 2px solid transparent;
    border: none;
    border-radius: 16px;
}

.favorite-movie-card:hover .remove-fav-btn {
    opacity: 1;
    background-color: #fff;
}

.favorite-movie-card:hover {
    outline-color: #fff;
}

.card-link {
    display: block;
    text-decoration: none;
    color: inherit;
    border-radius: 16px;
    overflow: hidden;
    height: 100%;
}

.poster {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

@media(max-width: 375px) {
    .card-link {
        height: 336px;
    }

    .poster {
        width: 224px;
    }

    .favorite-movie-card:hover {
        outline-color: transparent;
    }
}
</style>