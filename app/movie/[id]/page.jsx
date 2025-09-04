// 'use client' kaldırıldı → server component
import React from 'react'
import MovieContainer from '/containers/movies'

import { notFound } from 'next/navigation'

import { fetchSingleMovie } from "@/services/movie";

async function MoviePage({ params, searchParams }) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  
  const movieDetail = await fetchSingleMovie(resolvedParams.id);

  if (movieDetail.success === false) {
    notFound();
  }

  if (resolvedSearchParams.error === "true") {
    throw new Error("Something went wrong!");
  }

  return <MovieContainer movie={movieDetail} />;
}

export default MoviePage;