"use server";

import { getApiKey } from "@/lib/tmdb";

type TmdbVideo = {
  key: string;
  name?: string;
  site: string;
  type: string;
};

export async function fetchMovieVideos(movieId: string) {
  const API_KEY = getApiKey();

  let response = await fetch(
    `https://api.themoviedb.org/3/tv/${movieId}/videos?api_key=${API_KEY}`,
    {
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) {
    response = await fetch(
      `https://api.themoviedb.org/3/movie/${movieId}/videos?api_key=${API_KEY}`,
      {
        next: { revalidate: 3600 },
      }
    );
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch videos: ${response.statusText}`);
  }

  const data: { results?: TmdbVideo[] } = await response.json();
  const videos = data.results ?? [];
  
  // Prefer an official "Trailer" on YouTube, then any YouTube trailer, then any YouTube video
  const trailer = videos.find(
    (video) =>
      video.type === "Trailer" &&
      video.site === "YouTube" &&
      video.name?.toLowerCase().includes("trailer")
  );

  const youtubeTrailer = videos.find(
    (video) => video.type === "Trailer" && video.site === "YouTube"
  );

  const youtubeVideo = videos.find((video) => video.site === "YouTube");
  
  return trailer?.key || youtubeTrailer?.key || youtubeVideo?.key || null;
}

