export interface Movie {
    id: number;
    title: string;
    originalTitle: string;
    language: string;
    releaseYear: number;
    releaseDate: string;
    genres: string[];
    plot: string;
    runtime: number | null;
    budget: number | null;
    revenue: number | null;
    homepage: string;
    status: string;
    posterUrl: string;
    backdropUrl: string;
    trailerUrl: string;
    trailerYouTubeId: string;
    tmdbRating: number;
    searchL: string;
    keywords: string[];
    countriesOfOrigin: string[];
    languages: string[];
    cast: any[];
    director: string;
    production: any | null;
    awardsSummary: any | null;
}

export interface Genre {
    name: string;
}

export interface UserProfile {
    email: string;
    name: string;
    surname: string;
}