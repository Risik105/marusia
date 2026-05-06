import { defineStore } from "pinia";
import { ref } from "vue";
import type { UserProfile } from "../types";
import { loginUser, registerUser, logoutUser, getProfile } from "../api";

export const useAuthStore = defineStore('auth', () => {
    const profile = ref<UserProfile | null>(null);
    const isAuthenticated = ref(false);

    const loadProfile = async () => {
        try {
            const { data } = await getProfile();
            profile.value = data;
            isAuthenticated.value = true;
        } catch {
            profile.value = null;
            isAuthenticated.value = false;
        }
    };

    const signIn = async (email: string, password: string) => {
        await loginUser(email, password);
        await loadProfile();
    };

    const signUp = async (email: string, password: string, name: string, surname: string) => {
        await registerUser(email, password, name, surname);
        await loadProfile();
    };

    const signOut = async () => {
        await logoutUser();
        profile.value = null;
        isAuthenticated.value = false;
    };

    return { profile, isAuthenticated, loadProfile, signIn, signUp, signOut };
});
