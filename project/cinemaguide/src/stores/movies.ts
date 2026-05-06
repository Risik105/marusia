import { defineStore } from "pinia";
import { ref } from "vue";
import type { Movie } from "../types";
import { getRandomMovie, getTop10Movies, getMoviesByFilters, getMovieById } from "../api";

export const useMoviesStore = defineStore('movies', () => {
    const randomMovie = ref<Movie | null>(null);
    const top10Movies = ref<Movie[]>([]);

    const fetchRandomMovie = async () => {
        try {
            const { data } = await getRandomMovie();
            randomMovie.value = data;
        } catch (error) {
            console.error('Ошибка загрузки случайного фильма:', error);
        }
    };

    const fetTop10Movies = async () => {
        try {
            const { data } = await getTop10Movies();
            top10Movies.value = data;
        } catch (error) {
            console.error('Ошибка загрузки топ-10 фильмов:', error);
        }
    };

    const fetchMoviesByGenre = async (genre: string, page: number = 1, count: number = 10) => {
        try {
            const { data } = await getMoviesByFilters({ genre, page, count });
            return data;
        } catch (error) {
            console.error('Ошибка загрузки фильмов по жанрам:', error);
            return [];
        }
    };

    const searchMovies = async (title: string, page: number = 1, count: number = 20) => {
        try {
            const { data } = await getMoviesByFilters({ title, page, count });
            return data;
        } catch (error) {
            console.error('Ошибка поиска по названию:', error);
            return [];
        }
    };

    const fetchMovieDetails = async (id: number) => {
        try {
            const { data } = await getMovieById(id);
            return data;
        } catch (error) {
            console.error('Ошибка загрузки деталей фильма:', error);
            return null;
        }
    };

    return { randomMovie, top10Movies, fetchRandomMovie, fetTop10Movies, fetchMoviesByGenre, searchMovies, fetchMovieDetails };
});
