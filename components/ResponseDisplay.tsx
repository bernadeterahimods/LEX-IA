import React, { useState } from 'react';
import { Source } from '../types';

interface ResponseDisplayProps {
  response: string;
  sources: Source[];
  isLoading: boolean;
  error: string | null;
  onToggleFavorite?: () => void;
  isFavorite?: boolean;
}

const LoadingSkeleton: React.FC = () => (
  <div className="space-y-4 animate-pulse">
    <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded w-3/4"></div>
    <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded"></div>
    <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded"></div>
    <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded w-5/6"></div>
    <div className="mt-6 h-6 bg-slate-400 dark:bg-slate-600 rounded w-1/4"></div>
    <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded w-full"></div>
    <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded w-full"></div>
  </div>
);

const InitialState: React.FC = () => (
    <div className="text-center text-slate-500 dark:text-slate-400">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <h3 className="mt-2 text-lg font-medium text-slate-800 dark:text-slate-200">Aguardando sua consulta</h3>
        <p className="mt-1 text-sm">Preencha o formulário acima para iniciar.</p>
    </div>
);


export const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ 
    response, sources, isLoading, error, onToggleFavorite, isFavorite 
}) => {
  const [showSources, setShowSources] = useState(false);

  const formattedResponse = response.split('\n').map((paragraph, index) => (
    <p key={index} className="mb-4 last:mb-0">{paragraph}</p>
  ));
  
  return (
    <div className="w-full mt-6 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md min-h-[20rem] flex flex-col justify-center relative">
      {isLoading && <LoadingSkeleton />}
      {!isLoading && error && (
        <div className="text-center text-red-600 dark:text-red-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="mt-2 text-lg font-medium">Ocorreu um Erro</h3>
          <p className="mt-1 text-sm">{error}</p>
        </div>
      )}
      {!isLoading && !error && !response && <InitialState />}
      {!isLoading && !error && response && (
        <div className="text-slate-700 dark:text-slate-300">
          <div className="flex justify-between items-center mb-4 border-b pb-2 border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">Resposta</h2>
              {onToggleFavorite && (
                  <button
                    onClick={onToggleFavorite}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                    title={isFavorite ? "Remover dos favoritos" : "Salvar consulta"}
                  >
                     <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${isFavorite ? 'text-yellow-500 fill-yellow-500' : 'text-slate-400 hover:text-yellow-500'}`} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                     </svg>
                     <span className={`${isFavorite ? 'text-yellow-600 dark:text-yellow-500' : 'text-slate-500 dark:text-slate-400'}`}>
                        {isFavorite ? 'Salvo' : 'Salvar'}
                     </span>
                  </button>
              )}
          </div>
          <div className="prose prose-slate dark:prose-invert max-w-none">{formattedResponse}</div>
          {sources && sources.length > 0 && (
            <div className="mt-8">
              <div className="border-b pb-2 border-slate-200 dark:border-slate-700 flex justify-between items-center">
                 <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Fontes Consultadas</h3>
                 <button
                  onClick={() => setShowSources(!showSources)}
                  className="px-3 py-1 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600 flex items-center gap-2"
                  aria-expanded={showSources}
                  aria-controls="sources-list"
                >
                  {showSources ? 'Ocultar Fontes' : 'Mostrar Fontes'}
                  <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform duration-300 ${showSources ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
              <div
                id="sources-list"
                className={`transition-all duration-500 ease-in-out overflow-hidden ${showSources ? 'max-h-96 mt-4 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <ul className="space-y-2">
                  {sources.map((source, index) => {
                    const link = source.web?.uri || source.maps?.uri;
                    const title = source.web?.title || source.maps?.title || 'Fonte desconhecida';
                    if (!link) return null;
                    return (
                      <li key={index} className="flex items-start gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                        <a href={link} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline break-all">
                          {title}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
