import React, { useState, useCallback, useEffect } from 'react';
import { Sphere, Source, Favorite, HistoryItem } from './types';
import { getLegalInsight } from './services/geminiService';
import { Header } from './components/Header';
import { QueryForm } from './components/QueryForm';
import { ResponseDisplay } from './components/ResponseDisplay';
import { LogoGenerator } from './components/LogoGenerator';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { HistoryDrawer } from './components/HistoryDrawer';

const App: React.FC = () => {
  const [sphere, setSphere] = useState<Sphere>(Sphere.Federal);
  const [query, setQuery] = useState<string>('');
  const [law, setLaw] = useState<string>('');
  const [response, setResponse] = useState<string>('');
  const [sources, setSources] = useState<Source[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // State for advanced search
  const [actType, setActType] = useState<string>('');
  const [searchType, setSearchType] = useState<string>('all');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [lawStatus, setLawStatus] = useState<string>('');
  const [jurisprudence, setJurisprudence] = useState<boolean>(false);

  // State for logo generator
  const [isLogoGeneratorOpen, setIsLogoGeneratorOpen] = useState(false);

  // State for favorites
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [currentFavoriteId, setCurrentFavoriteId] = useState<string | null>(null);

  // State for history
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Load data from local storage on mount
  useEffect(() => {
    const savedFavorites = localStorage.getItem('lexia_favorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (e) {
        console.error("Failed to parse favorites", e);
      }
    }

    const savedHistory = localStorage.getItem('lexia_history');
    if (savedHistory) {
        try {
            setHistory(JSON.parse(savedHistory));
        } catch (e) {
            console.error("Failed to parse history", e);
        }
    }
  }, []);

  // --- Favorites Logic ---
  const saveFavoritesToStorage = (favs: Favorite[]) => {
    localStorage.setItem('lexia_favorites', JSON.stringify(favs));
  };

  const handleToggleFavorite = () => {
    if (!response) return;

    if (currentFavoriteId) {
      // Remove favorite
      const newFavorites = favorites.filter(f => f.id !== currentFavoriteId);
      setFavorites(newFavorites);
      saveFavoritesToStorage(newFavorites);
      setCurrentFavoriteId(null);
    } else {
      // Add favorite
      const newFavorite: Favorite = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        query,
        sphere,
        law,
        actType,
        searchType,
        startDate,
        endDate,
        lawStatus,
        jurisprudence,
        response,
        sources
      };
      const newFavorites = [newFavorite, ...favorites];
      setFavorites(newFavorites);
      saveFavoritesToStorage(newFavorites);
      setCurrentFavoriteId(newFavorite.id);
    }
  };

  const handleLoadFavorite = (fav: Favorite) => {
    setSphere(fav.sphere);
    setQuery(fav.query);
    setLaw(fav.law);
    setActType(fav.actType);
    setSearchType(fav.searchType);
    setStartDate(fav.startDate);
    setEndDate(fav.endDate);
    setLawStatus(fav.lawStatus);
    setJurisprudence(fav.jurisprudence);
    
    setResponse(fav.response);
    setSources(fav.sources);
    setError(null);
    setCurrentFavoriteId(fav.id);
  };

  const handleDeleteFavorite = (id: string) => {
    const newFavorites = favorites.filter(f => f.id !== id);
    setFavorites(newFavorites);
    saveFavoritesToStorage(newFavorites);
    if (currentFavoriteId === id) {
      setCurrentFavoriteId(null);
    }
  };

  // --- History Logic ---
  const addToHistory = (resultAnswer: string, resultSources: Source[]) => {
      const newHistoryItem: HistoryItem = {
          id: crypto.randomUUID(),
          timestamp: Date.now(),
          query,
          sphere,
          law,
          actType,
          searchType,
          startDate,
          endDate,
          lawStatus,
          jurisprudence,
          response: resultAnswer,
          sources: resultSources
      };

      // Keep only the last 50 items to avoid localStorage bloat
      const newHistory = [newHistoryItem, ...history].slice(0, 50);
      setHistory(newHistory);
      localStorage.setItem('lexia_history', JSON.stringify(newHistory));
  };

  const handleLoadHistory = (item: HistoryItem) => {
      setSphere(item.sphere);
      setQuery(item.query);
      setLaw(item.law);
      setActType(item.actType);
      setSearchType(item.searchType);
      setStartDate(item.startDate);
      setEndDate(item.endDate);
      setLawStatus(item.lawStatus);
      setJurisprudence(item.jurisprudence);

      setResponse(item.response);
      setSources(item.sources);
      setError(null);
      // Reset favorite ID because we just loaded from history, we don't know if this specific instance is favorited unless we check contents
      // For simplicity, we assume it's a new context, or we could check if an identical favorite exists.
      // Let's check if this exact response is already in favorites
      const existingFav = favorites.find(f => f.response === item.response && f.query === item.query);
      setCurrentFavoriteId(existingFav ? existingFav.id : null);
  };

  const handleClearHistory = () => {
      setHistory([]);
      localStorage.removeItem('lexia_history');
  };

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      setError("Por favor, digite sua pergunta.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setResponse('');
    setSources([]);
    setCurrentFavoriteId(null); 

    try {
      const result = await getLegalInsight(query, sphere, law, actType, searchType, startDate, endDate, lawStatus, jurisprudence);
      setResponse(result.answer);
      setSources(result.sources);
      // Add to history on success
      addToHistory(result.answer, result.sources);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Ocorreu um erro inesperado.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [query, sphere, law, actType, searchType, startDate, endDate, lawStatus, jurisprudence, history, favorites]); // Added history dependencies

  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-3xl mx-auto">
        <Header 
            onOpenLogoGenerator={() => setIsLogoGeneratorOpen(true)} 
            onOpenFavorites={() => setIsFavoritesOpen(true)}
            onOpenHistory={() => setIsHistoryOpen(true)}
        />
        <main className="mt-8 bg-white dark:bg-slate-800/50 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700">
          <QueryForm
            sphere={sphere}
            setSphere={setSphere}
            query={query}
            setQuery={setQuery}
            law={law}
            setLaw={setLaw}
            handleSubmit={handleSubmit}
            isLoading={isLoading}
            actType={actType}
            setActType={setActType}
            searchType={searchType}
            setSearchType={setSearchType}
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
            lawStatus={lawStatus}
            setLawStatus={setLawStatus}
            jurisprudence={jurisprudence}
            setJurisprudence={setJurisprudence}
          />
        </main>
        <ResponseDisplay
            response={response}
            sources={sources}
            isLoading={isLoading}
            error={error}
            onToggleFavorite={response ? handleToggleFavorite : undefined}
            isFavorite={!!currentFavoriteId}
        />
      </div>
       <footer className="text-center py-6 text-sm text-slate-500 dark:text-slate-400">
          <p>Potencializado por Google Gemini. As informações são geradas por IA e podem conter imprecisões.</p>
          <p>&copy; {new Date().getFullYear()} LEXia. Todos os direitos reservados.</p>
        </footer>

        <LogoGenerator 
            isOpen={isLogoGeneratorOpen} 
            onClose={() => setIsLogoGeneratorOpen(false)} 
        />

        <FavoritesDrawer
            isOpen={isFavoritesOpen}
            onClose={() => setIsFavoritesOpen(false)}
            favorites={favorites}
            onLoadFavorite={handleLoadFavorite}
            onDeleteFavorite={handleDeleteFavorite}
        />

        <HistoryDrawer
            isOpen={isHistoryOpen}
            onClose={() => setIsHistoryOpen(false)}
            historyItems={history}
            onLoadHistory={handleLoadHistory}
            onClearHistory={handleClearHistory}
        />
    </div>
  );
};

export default App;