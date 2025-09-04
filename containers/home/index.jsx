import React from 'react'

import FeaturedMovie from '@/components/featured-movie'
import Categories from '@/components/categories'

import MoviesSection from '@/components/movies-section'

function HomeContainer({
  popularMovies = [],
  topRatedMovies = [],
  categories = [],
  selectedCategory = { movies: [] },
}) {
  return (
    <div>
      {popularMovies.length > 0 && (
        <FeaturedMovie
          movie={popularMovies[Math.floor(Math.random() * popularMovies.length)]}
        />
      )}
      {categories.length > 0 && (
        <Categories categories={categories.slice(1, 6)} />
      )}
      {!!selectedCategory.movies.length && (
        <MoviesSection
          title={categories.find(({ id }) => id === +selectedCategory.id)?.name}
          movies={selectedCategory.movies.slice(1, 7)}
        />
      )}
      {popularMovies.length > 0 && (
        <MoviesSection title="Popular Films" movies={popularMovies.slice(1, 7)} />
      )}
      {topRatedMovies.length > 0 && (
        <MoviesSection
          title="Your favorites"
          movies={topRatedMovies.slice(1, 7)}
        />
      )}
    </div>
  );
}

export default HomeContainer;