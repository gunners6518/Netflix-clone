"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import type { Movie } from "@/lib/tmdb";
import { X } from "lucide-react";

type RowClientProps = {
  title: string;
  movies: Movie[];
  isLargeRow?: boolean;
};

export function RowClient({ title, movies, isLargeRow }: RowClientProps) {
  const [trailerUrl, setTrailerUrl] = useState<string | null>(null);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [trailerMissing, setTrailerMissing] = useState(false);
  // Tracks the latest click so a slow response for a previous title is ignored
  const latestRequestId = useRef<string | null>(null);

  const handleClick = async (movie: Movie, e: React.MouseEvent) => {
    e.preventDefault();
    
    if (trailerUrl && selectedMovie?.id === movie.id) {
      setTrailerUrl(null);
      setSelectedMovie(null);
      return;
    }
    
    latestRequestId.current = movie.id;
    setSelectedMovie(movie);
    setTrailerUrl(null);
    setTrailerMissing(false);

    try {
      const response = await fetch(`/api/movies/${movie.id}/videos`);
      const data: { key?: string | null } = await response.json();
      if (latestRequestId.current !== movie.id) {
        return;
      }

      if (data.key) {
        setTrailerUrl(data.key);
      } else {
        setTrailerMissing(true);
      }
    } catch (error) {
      console.error("Failed to fetch trailer:", error);
      if (latestRequestId.current === movie.id) {
        setTrailerMissing(true);
      }
    }
  };

  const handleClose = () => {
    latestRequestId.current = null;
    setTrailerUrl(null);
    setSelectedMovie(null);
    setTrailerMissing(false);
  };

  const image_url = "https://image.tmdb.org/t/p/original";

  return (
    <div className="ml-5 text-white relative">
      <h2 className="text-xl md:text-2xl font-bold mb-4 px-5">{title}</h2>
      <div className="flex overflow-y-hidden overflow-x-scroll p-5 scrollbar-hide gap-2">
        {movies
          .filter((movie) => {
            const imagePath = isLargeRow ? movie.poster_path : movie.backdrop_path;
            return imagePath;
          })
          .map((movie) => (
            <div key={movie.id} className="flex-shrink-0 group relative">
              <Link 
                href={`/movie/${movie.id}`} 
                scroll={false}
                className="block"
              >
                <img
                  className={`object-cover rounded transition-transform duration-300 cursor-pointer ${
                    isLargeRow 
                      ? "h-[300px] md:h-[450px] w-[200px] md:w-[300px] group-hover:scale-105" 
                      : "h-[150px] md:h-[200px] w-[250px] md:w-[350px] group-hover:scale-105"
                  }`}
                  src={`${image_url}${
                    isLargeRow ? movie.poster_path : movie.backdrop_path
                  }`}
                  alt={movie.name}
                  onClick={(e) => handleClick(movie, e)}
                />
              </Link>
            </div>
          ))}
      </div>
      
      {selectedMovie && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleClose();
            }
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleClose();
            }}
            className="absolute top-4 right-4 md:top-8 md:right-8 z-[60] text-white hover:text-gray-300 transition-colors bg-black/50 hover:bg-black/70 rounded-full p-2 backdrop-blur-sm"
            aria-label="Close"
          >
            <X className="h-8 w-8 md:h-10 md:w-10" />
          </button>
          
          <div 
            className="w-full max-w-6xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="absolute inset-0 bg-cover bg-center rounded-lg opacity-30"
              style={{
                backgroundImage: `url("${image_url}${selectedMovie.backdrop_path || selectedMovie.poster_path}")`,
              }}
            />
            
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80 rounded-lg" />
            
            <div className="relative z-10 p-6 md:p-12">
              <h3 className="text-2xl md:text-4xl font-bold mb-4 md:mb-6">
                {selectedMovie.name}
              </h3>
              
              {trailerUrl ? (
                <div className="aspect-video w-full rounded-lg overflow-hidden shadow-2xl">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${trailerUrl}?autoplay=1&rel=0`}
                    title={`${selectedMovie.name} - Trailer`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="aspect-video w-full rounded-lg overflow-hidden bg-gray-900 flex items-center justify-center">
                  <p className="text-gray-400">
                    {trailerMissing ? "No trailer available for this title." : "Loading trailer..."}
                  </p>
                </div>
              )}
              
              {selectedMovie.overview && (
                <p className="mt-4 md:mt-6 text-sm md:text-base text-gray-300 line-clamp-3">
                  {selectedMovie.overview}
                </p>
              )}
              
              <Link
                href={`/movie/${selectedMovie.id}`}
                className="inline-block mt-4 md:mt-6 px-6 py-2 bg-brand-accent hover:bg-brand-accent/90 text-white rounded font-semibold transition-colors"
                onClick={handleClose}
              >
                More info
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

