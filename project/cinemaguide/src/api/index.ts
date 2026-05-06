import axios from "axios";
import type { Movie, Genre, UserProfile } from "../types";

const api = axios.create({
    baseURL: 'https://cinemaguide.skillbox.cc/',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Авторизация

export const loginUser = async (email: string, password: string) => {
    return api.post('/auth/login', { email, password });
};

export const registerUser = async (email: string, password: string, name: string, surname: string) => {
    return api.post('/user', { email, password, name, surname });
}

export const logoutUser = async () => {
    return api.get('/auth/logout');
}

export const getProfile = async () => {
    return api.get('/profile');
};

// Фильмы
export const getRandomMovie = async () => {
    return api.get<Movie>('/movie/random');
};

export const getTop10Movies = async () => {
    return api.get<Movie[]>('/movie/top10');
};

export const getGenresList = async () => {
    const res = await api.get<string[]>('/movie/genres');
    return res.data.map((name) => ({
        name,
    })) as Genre[];
};

export const getMovies = async (params: { title: string; genre: string }) => {
    return api.get<Movie[]>('/movie', { params });
};

export const getMoviesByFilters = async (params: { title?: string; genre?: string; page?: number; count?: number }) => {
    return api.get<Movie[]>('/movie', { params });
}

export const getMovieById = async (movieId: number) => {
    return api.get<Movie>(`/movie/${movieId}`);
};

// Favorites
export const getFavoritesList = async () => {
    return api.get<Movie[]>('/favorites');
};

export const addToFavorites = async (movieId: number) => {
    return api.post('/favorites', { id: movieId.toString() });
};

export const removeFromFavorites = async (movieId: number) => {
    return api.delete(`/favorites/${movieId}`);
};

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            console.warn('Сессия закончилась');
        }
        return Promise.reject(error)
    }
);
