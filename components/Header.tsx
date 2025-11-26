import React from 'react';

const BalanceScaleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a2 2 0 002 2h10a2 2 0 002-2l-3-9m0 0l3-1m-6 0v14m-3-14a2 2 0 114 0M9 7h6m-6 10h6" />
  </svg>
);

interface HeaderProps {
    onOpenLogoGenerator: () => void;
    onOpenFavorites: () => void;
    onOpenHistory: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenLogoGenerator, onOpenFavorites, onOpenHistory }) => {
  return (
    <header className="w-full text-center py-6 relative">
        <div className="absolute top-6 right-0 flex gap-2">
            <button 
                onClick={onOpenHistory}
                title="Histórico de Consultas"
                className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            </button>
            <button 
                onClick={onOpenFavorites}
                title="Consultas Salvas"
                className="p-2 text-slate-400 hover:text-yellow-500 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
            >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
            </button>
            <button 
                onClick={onOpenLogoGenerator}
                title="Gerar Ícone do App com IA"
                className="p-2 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            </button>
        </div>
      <div className="flex items-center justify-center gap-3">
        <BalanceScaleIcon />
        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-200">
          LEXia
        </h1>
      </div>
      <p className="text-slate-600 dark:text-slate-400 mt-2">
        Seu assistente para dúvidas sobre a legislação brasileira.
      </p>
    </header>
  );
};