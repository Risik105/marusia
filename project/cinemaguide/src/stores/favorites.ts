import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Movie } from '../types';
import { getFavoritesList, addToFavorites, removeFromFavorites } from '../api';

export const useFavoriteStore = defineStore('favorites', () => {
    const favorites = ref<Movie[]>([]);

    const loadFavorites = async () => {
        try {
            const { data } = await getFavoritesList();
            favorites.value = data;
        } catch (error) {
            console.error('Ошибка загрузки избранного:', error);
        }
    };

    const addFavorite = async (movieId: number) => {
        await addToFavorites(movieId);
        await loadFavorites();
    };

    const removeFavorite = async (movieId: number) => {
        await removeFromFavorites(movieId);
        await loadFavorites();
    };

    const checkIsFavorite = (movieId: number) => favorites.value.some((movie) => movie.id === movieId);

    return { favorites, loadFavorites, addFavorite, removeFavorite, checkIsFavorite };
});
