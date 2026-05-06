import { defineStore } from "pinia";
import { ref } from "vue";
import type { Genre } from "../types";
import { getGenresList } from "../api";

export const useGenresStore = defineStore('genres', () => {
    const genres = ref<Genre[]>([]);

    const loadGenres = async () => {
        if (genres.value.length > 0) return;
        try {
            genres.value = await getGenresList();
        } catch (error) {
            console.error('Ошибка загрузки жанров:', error);
        }
    };

    return { genres, loadGenres };
});
