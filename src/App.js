import React, { useState, useMemo } from 'react';
import ListeFilms from './components/ListeFilms';
import Filtre from './components/Filtre';
import AjoutFilm from './components/AjoutFilm';
import inceptionImg from './components/Img/MV5BMjExMjkwNTQ0Nl5BMl5BanBnXkFtZTcwNTY0OTk1Mw@@._V1_.jpg';
import interstellarImg from './components/Img/712I5GOGprL._UF1000,1000_QL80_.jpg';
import lalalandImg from './components/Img/La_La_Land_(film).png';
import roiLionImg from './components/Img/images.webp';

function App() {
  // État initial avec quelques films d'exemple
  const [films, setFilms] = useState([
    {
      id: 1,
      titre: "Inception",
      description: "Un voleur qui vole des secrets corporatifs grâce à l'utilisation de la technologie de partage de rêves reçoit la tâche inverse de planter une idée dans l'esprit d'un PDG.",
      afficheUrl: inceptionImg,
      note: 8
    },
    {
      id: 2,
      titre: "Le Roi Lion",
      description: "Simba, un jeune lion, doit surmonter la tragédie et assumer son destin en tant que roi de la savane africaine.",
      afficheUrl: roiLionImg,
      note: 9
    },
    {
      id: 3,
      titre: "Interstellar",
      description: "Une équipe d'explorateurs voyage à travers un trou de ver dans l'espace dans une tentative de garantir la survie de l'humanité.",
      afficheUrl: interstellarImg,
      note: 7
    },
    {
      id: 4,
      titre: "La La Land",
      description: "Un acteur et une musicienne se rencontrent et tombent amoureux à Los Angeles, mais leurs carrières les séparent.",
      afficheUrl: lalalandImg,
      note: 8
    }
  ]);

  // États pour les filtres
  const [filtreTitre, setFiltreTitre] = useState('');
  const [filtreNote, setFiltreNote] = useState(0);

  // Fonction pour ajouter un nouveau film
  const ajouterFilm = (nouveauFilm) => {
    setFilms(prevFilms => [...prevFilms, nouveauFilm]);
  };

  // Filtrage des films avec useMemo pour optimiser les performances
  const filmsFiltres = useMemo(() => {
    return films.filter(film => {
      const correspondTitre = film.titre.toLowerCase().includes(filtreTitre.toLowerCase());
      const correspondNote = film.note >= filtreNote;
      return correspondTitre && correspondNote;
    });
  }, [films, filtreTitre, filtreNote]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-purple-800 font-sans">
      <header className="text-center py-10 px-5 text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-2.5 drop-shadow-lg">
          🎬 Ma Collection de Films
        </h1>
        <p className="text-lg md:text-xl opacity-90 font-light">
          Découvrez, ajoutez et filtrez vos films préférés
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-5 pb-10">
        <AjoutFilm onAjouterFilm={ajouterFilm} />
        
        <Filtre 
          filtreTitre={filtreTitre}
          filtreNote={filtreNote}
          onFiltreTitreChange={setFiltreTitre}
          onFiltreNoteChange={setFiltreNote}
        />

        <div className="mt-8">
          <h2 className="text-white text-2xl font-semibold mb-5 ml-5 drop-shadow-md">
            Films ({filmsFiltres.length})
          </h2>
          <ListeFilms films={filmsFiltres} />
        </div>
      </main>
    </div>
  );
}

export default App;
