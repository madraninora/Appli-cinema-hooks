import React from 'react';

const CarteFilm = ({ film }) => {
  const { titre, description, afficheUrl, note } = film;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl m-2.5 w-72">
      <div className="relative h-48 overflow-hidden flex items-center justify-center bg-gray-100">
        <img 
          src={afficheUrl} 
          alt={titre} 
          className="w-full h-full object-contain"
        />
        <div className="absolute top-2.5 right-2.5 bg-black bg-opacity-80 text-white px-2 py-1 rounded-full text-xs font-bold">
          {note}/10
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{titre}</h3>
        <p className="text-sm text-gray-600 leading-relaxed mb-3 line-clamp-3">
          {description}
        </p>
        <div className="flex items-center">
          <div className="flex gap-0.5">
            {[...Array(10)].map((_, index) => (
              <span 
                key={index} 
                className={`text-base transition-colors duration-200 ${
                  index < note ? 'text-yellow-400' : 'text-gray-300'
                }`}
              >
                ★
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarteFilm; 