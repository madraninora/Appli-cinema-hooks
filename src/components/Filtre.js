import React from 'react';

const Filtre = ({ filtreTitre, filtreNote, onFiltreTitreChange, onFiltreNoteChange }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow-lg m-5 flex flex-wrap gap-5 items-center">
      <div className="flex flex-col gap-2 min-w-48">
        <label htmlFor="filtre-titre" className="font-semibold text-gray-800 text-sm">
          Filtrer par titre :
        </label>
        <input
          id="filtre-titre"
          type="text"
          value={filtreTitre}
          onChange={(e) => onFiltreTitreChange(e.target.value)}
          placeholder="Rechercher un film..."
          className="px-3 py-2.5 border-2 border-gray-300 rounded-lg text-sm transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>
      
      <div className="flex flex-col gap-2 min-w-48">
        <label htmlFor="filtre-note" className="font-semibold text-gray-800 text-sm">
          Note minimum :
        </label>
        <select
          id="filtre-note"
          value={filtreNote}
          onChange={(e) => onFiltreNoteChange(Number(e.target.value))}
          className="px-3 py-2.5 border-2 border-gray-300 rounded-lg text-sm transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        >
          <option value={0}>Toutes les notes</option>
          <option value={1}>1+ étoiles</option>
          <option value={2}>2+ étoiles</option>
          <option value={3}>3+ étoiles</option>
          <option value={4}>4+ étoiles</option>
          <option value={5}>5+ étoiles</option>
          <option value={6}>6+ étoiles</option>
          <option value={7}>7+ étoiles</option>
          <option value={8}>8+ étoiles</option>
          <option value={9}>9+ étoiles</option>
          <option value={10}>10 étoiles</option>
        </select>
      </div>
    </div>
  );
};

export default Filtre; 