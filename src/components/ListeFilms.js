import React from 'react';
import CarteFilm from './CarteFilm';

const ListeFilms = ({ films }) => {
  if (films.length === 0) {
    return (
      <div className="text-center py-10 text-gray-600 text-lg">
        <p>Aucun film trouvé</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 p-5 max-w-7xl mx-auto">
      {films.map((film, index) => (
        <CarteFilm key={index} film={film} />
      ))}
    </div>
  );
};

export default ListeFilms; 