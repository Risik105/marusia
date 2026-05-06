import { createRouter, createWebHistory } from "vue-router";
import HomeView from '../views/HomeView.vue';
import GenresView from '../views/GenresView.vue';
import GenreView from '../views/GenreView.vue';
import MovieView from '../views/MovieView.vue';
import AccountView from '../views/AccountView.vue';
import { useAuthStore } from "../stores/auth";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', name: 'home', component: HomeView },
        { path: '/genres', name: 'genres', component: GenresView },
        { path: '/genres/:genre', name: 'genre', component: GenreView },
        { path: '/movies/:id', name: 'movie', component: MovieView },
        { path: '/account', name: 'account', component: AccountView, meta: { requiresAuth: true } },
    ],
});

router.beforeEach(async (to, from, next) => {
    const authStore = useAuthStore();
    await authStore.loadProfile();
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        next({ name: 'home' });
    } else {
        next();
    }
});

export default router;