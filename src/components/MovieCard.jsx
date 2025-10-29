import React from 'react';

const MovieCard = ({ movie: { title, vote_average, poster_path, original_language, release_date } }) => {
  const imageUrl = poster_path
    ? `https://image.tmdb.org/t/p/w500${poster_path}`
    : '/placeholder.png'; // local placeholder image

  return (
    <div className="movie-card">
      <img src={imageUrl} alt={title || 'Movie poster'} loading="lazy" />
      <h3>{title}</h3>
      <p>⭐ {vote_average}</p>
      <p>Lang: {original_language?.toUpperCase()}</p>
      <p>{release_date}</p>
    </div>
  );
};


export default MovieCard;
