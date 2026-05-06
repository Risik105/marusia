<script setup lang="ts">
    import { onMounted } from 'vue';
    import { useMoviesStore } from '../stores/movies';
    import { useFavoriteStore } from '../stores/favorites';
    import RandomMovieBlock from '../components/RandomMovieBlock.vue';
    import TopMoviesBlock from '../components/TopMoviesBlock.vue';
    import { useAuthStore } from '../stores/auth';

    const moviesStore = useMoviesStore();
    const favoritesStore = useFavoriteStore();

    const authStore = useAuthStore();

    onMounted(async () => {
        await moviesStore.fetchRandomMovie();
        await moviesStore.fetTop10Movies();
        if (authStore.isAuthenticated) await favoritesStore.loadFavorites();
    });
</script>

<template>
    <div class="home-page">
        <RandomMovieBlock :movie="moviesStore.randomMovie" @refresh="moviesStore.fetchRandomMovie" />
        <TopMoviesBlock :movies="moviesStore.top10Movies" />
    </div>
</template>
