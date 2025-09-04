import React from 'react'
import { CategoriesLoading } from '@/components/categories/loading'
import FutureMovieLoading from '@/components/featured-movie/loading'
import MovieSectionLoading from '@/components/movies-section/loading'

function HomeLoading() {
  return (
    <>
      <FutureMovieLoading />
      <CategoriesLoading />
      <MovieSectionLoading/>
      <MovieSectionLoading />
      <MovieSectionLoading />
    </>
  );
}

export default HomeLoading;