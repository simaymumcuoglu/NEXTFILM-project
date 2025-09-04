import React from "react";
import HomeContainer from "@/containers/home";

import {
  fetchPopularMovies,
  fetchTopRatedMovies,
  fetchGenres,
  fetchMoviesByGenre,
} from "@/services/movie";

async function HomePage({ params }) {
    const resolvedParams = await params;
    
    const pagePromises = [
      fetchPopularMovies(),
      fetchTopRatedMovies(),
      fetchGenres(),
    ];
  
    if (!!resolvedParams.category?.length) {
      pagePromises.push(fetchMoviesByGenre(resolvedParams.category[0]));
    }
  
    const [popularMovies, topRatedMovies, genres, selectedCategoryMovies] =
      await Promise.all(pagePromises);
  
    return (
      <HomeContainer
        categories={genres}
        popularMovies={popularMovies}
        topRatedMovies={topRatedMovies}
        selectedCategory={{
          id: resolvedParams.category?.[0] ?? "",
          movies: selectedCategoryMovies ?? [],
        }}
      />
    );
  }
  
  export default HomePage;