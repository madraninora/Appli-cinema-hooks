import React, { useState } from 'react';

const AjoutFilm = ({ onAjouterFilm }) => {
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    afficheUrl: '',
    note: 5
  });
  const [isFormVisible, setIsFormVisible] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'note' ? Number(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.titre.trim() && formData.description.trim() && formData.afficheUrl.trim()) {
      onAjouterFilm({
        ...formData,
        id: Date.now() // Génère un ID unique
      });
      setFormData({
        titre: '',
        description: '',
        afficheUrl: '',
        note: 5
      });
      setIsFormVisible(false);
    }
  };

  const toggleForm = () => {
    setIsFormVisible(!isFormVisible);
  };

  return (
    <div className="m-5">
      <button 
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-base font-semibold transition-colors duration-300"
        onClick={toggleForm}
      >
        {isFormVisible ? 'Annuler' : '+ Ajouter un film'}
      </button>

      {isFormVisible && (
        <form className="bg-white p-6 rounded-xl shadow-lg mt-4 max-w-lg" onSubmit={handleSubmit}>
          <h3 className="text-xl font-semibold text-gray-800 mb-5">Ajouter un nouveau film</h3>
          
          <div className="mb-4">
            <label htmlFor="titre" className="block font-semibold text-gray-800 text-sm mb-1.5">
              Titre *
            </label>
            <input
              id="titre"
              name="titre"
              type="text"
              value={formData.titre}
              onChange={handleInputChange}
              required
              placeholder="Titre du film"
              className="w-full px-3 py-2.5 border-2 border-gray-300 rounded-lg text-sm transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="description" className="block font-semibold text-gray-800 text-sm mb-1.5">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
              placeholder="Description du film"
              rows="4"
              className="w-full px-3 py-2.5 border-2 border-gray-300 rounded-lg text-sm transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 resize-y min-h-20"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="afficheUrl" className="block font-semibold text-gray-800 text-sm mb-1.5">
              URL de l'affiche *
            </label>
            <input
              id="afficheUrl"
              name="afficheUrl"
              type="url"
              value={formData.afficheUrl}
              onChange={handleInputChange}
              required
              placeholder="https://example.com/affiche.jpg"
              className="w-full px-3 py-2.5 border-2 border-gray-300 rounded-lg text-sm transition-colors duration-300 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
          </div>

          <div className="mb-6">
            <label htmlFor="note" className="block font-semibold text-gray-800 text-sm mb-1.5">
              Note (1-10)
            </label>
            <div className="flex items-center gap-3">
              <input
                id="note"
                name="note"
                type="range"
                min="1"
                max="10"
                value={formData.note}
                onChange={handleInputChange}
                className="flex-1"
              />
              <span className="font-semibold text-blue-600">{formData.note}/10</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button 
              type="submit" 
              className="flex-1 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-300"
            >
              Ajouter le film
            </button>
            <button 
              type="button" 
              className="bg-gray-600 hover:bg-gray-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors duration-300"
              onClick={toggleForm}
            >
              Annuler
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default AjoutFilm; 