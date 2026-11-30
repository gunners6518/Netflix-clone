import { Suspense } from "react";
import { Header } from "./components/Header";
import { Banner } from "./components/Banner";
import { MovieRow } from "./components/MovieRow";
import { RowSkeleton } from "./components/RowSkeleton";
import { SetupNotice } from "./components/SetupNotice";
import { fetchRandomMovie, getMovieCategories, hasTmdbApiKey } from "@/lib/tmdb";

export default async function HomePage() {
  if (!hasTmdbApiKey()) {
    return <SetupNotice />;
  }

  const bannerMovie = await fetchRandomMovie();
  const movieCategories = getMovieCategories();

  return (
    <div className="App">
      <Header />
      <Banner movie={bannerMovie} />
      {movieCategories.map((category) => (
        <Suspense key={category.title} fallback={<RowSkeleton />}>
          <MovieRow category={category} />
        </Suspense>
      ))}
      <footer className="px-10 py-12 text-xs text-gray-500">
        Portfolio project — not affiliated with Netflix. This product uses the TMDB API but is
        not endorsed or certified by TMDB.
      </footer>
    </div>
  );
}

