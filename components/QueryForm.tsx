import React, { useState } from 'react';
import { Sphere } from '../types';

interface QueryFormProps {
  sphere: Sphere;
  setSphere: (sphere: Sphere) => void;
  query: string;
  setQuery: (query: string) => void;
  law: string;
  setLaw: (law: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  actType: string;
  setActType: (actType: string) => void;
  searchType: string;
  setSearchType: (searchType: string) => void;
  startDate: string;
  setStartDate: (date: string) => void;
  endDate: string;
  setEndDate: (date: string) => void;
  lawStatus: string;
  setLawStatus: (status: string) => void;
  jurisprudence: boolean;
  setJurisprudence: (jurisprudence: boolean) => void;
}

const SphereButton = ({ label, value, currentSphere, setSphere }: { label: string, value: Sphere, currentSphere: Sphere, setSphere: (sphere: Sphere) => void }) => {
  const isSelected = value === currentSphere;
  return (
    <button
      type="button"
      onClick={() => setSphere(value)}
      className={`flex-1 py-2 px-4 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
        isSelected
          ? 'bg-blue-600 text-white shadow'
          : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600'
      }`}
    >
      {label}
    </button>
  );
}

const actTypes = [
  'Lei Ordinária', 'Lei Complementar', 'Decreto', 'Resolução', 'Medida Provisória',
  'Lei Constitucional', 'Emenda Constitucional', 'Decreto-Lei', 'Constituição Federal',
  'Emenda Constitucional de Revisão'
];

const lawStatuses = [
    'Normas em vigor', 'Normas revogadas', 'Normas com vigência esgotada',
    'Normas inconstitucionais', 'Normas repristinadas', 'Atos declarados sem efeito',
    'Atos cancelados', 'Normas que contém informações revogadas tacitamente'
];

export const QueryForm: React.FC<QueryFormProps> = ({ 
    sphere, setSphere, query, setQuery, law, setLaw, handleSubmit, isLoading,
    actType, setActType, searchType, setSearchType, startDate, setStartDate, endDate, setEndDate, lawStatus, setLawStatus,
    jurisprudence, setJurisprudence
}) => {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleClearFilters = () => {
    setActType('');
    setLawStatus('');
    setSearchType('all');
    setStartDate('');
    setEndDate('');
    setJurisprudence(false);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          1. Selecione a Esfera Jurídica
        </label>
        <div className="flex space-x-2 bg-slate-200 dark:bg-slate-800 p-1 rounded-lg">
          <SphereButton label="Municipal" value={Sphere.Municipal} currentSphere={sphere} setSphere={setSphere} />
          <SphereButton label="Estadual" value={Sphere.Estadual} currentSphere={sphere} setSphere={setSphere} />
          <SphereButton label="Federal" value={Sphere.Federal} currentSphere={sphere} setSphere={setSphere} />
        </div>
      </div>

      <div>
        <label htmlFor="law" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          2. Sobre qual Lei ou Assunto? (Opcional)
        </label>
        <input
          type="text"
          id="law"
          name="law"
          className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition dark:bg-slate-800 dark:text-slate-200 placeholder-slate-400"
          placeholder="Ex: Código de Defesa do Consumidor, CLT, Lei Maria da Penha"
          value={law}
          onChange={(e) => setLaw(e.target.value)}
          disabled={isLoading}
        />
      </div>

      <div>
        <label htmlFor="query" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          3. Digite sua pergunta
        </label>
        <textarea
          id="query"
          name="query"
          rows={5}
          className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition dark:bg-slate-800 dark:text-slate-200 placeholder-slate-400"
          placeholder="Ex: Quais são as regras para licença-maternidade?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          required
          disabled={isLoading}
        />
      </div>

      <button
        type="button"
        onClick={() => setShowAdvanced(!showAdvanced)}
        className="w-full flex justify-center items-center py-2 px-4 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm text-sm font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        aria-expanded={showAdvanced}
        aria-controls="advanced-search-panel"
      >
        Busca Avançada
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ml-2 transition-transform duration-300 ${showAdvanced ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
    </button>

    <div id="advanced-search-panel" className={`transition-all duration-500 ease-in-out overflow-hidden ${showAdvanced ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="space-y-4 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="actType" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">4. Tipo de Ato</label>
                    <select
                        id="actType"
                        value={actType}
                        onChange={e => setActType(e.target.value)}
                        disabled={isLoading}
                        className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition dark:bg-slate-800 dark:text-slate-200"
                    >
                        <option value="">Todos</option>
                        {actTypes.map(type => <option key={type} value={type}>{type}</option>)}
                    </select>
                </div>
                 <div>
                    <label htmlFor="lawStatus" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">5. Status da Lei</label>
                    <select
                        id="lawStatus"
                        value={lawStatus}
                        onChange={e => setLawStatus(e.target.value)}
                        disabled={isLoading}
                        className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition dark:bg-slate-800 dark:text-slate-200"
                    >
                        <option value="">Todos os status</option>
                        {lawStatuses.map(status => <option key={status} value={status}>{status}</option>)}
                    </select>
                </div>
            </div>
             <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">6. Tipo de Pesquisa</label>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {[
                        {id: 'searchAll', value: 'all', label: 'Todos os tipos'},
                        {id: 'searchEmenta', value: 'ementa', label: 'Pela ementa'},
                        {id: 'searchIntegra', value: 'integra', label: 'Pela íntegra'},
                    ].map(item => (
                        <div key={item.id} className="flex items-center">
                            <input
                                type="radio"
                                id={item.id}
                                name="searchType"
                                value={item.value}
                                checked={searchType === item.value}
                                onChange={e => setSearchType(e.target.value)}
                                disabled={isLoading}
                                className="h-4 w-4 text-blue-600 border-slate-300 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:checked:bg-blue-500"
                            />
                            <label htmlFor={item.id} className="ml-2 block text-sm text-slate-900 dark:text-slate-300">{item.label}</label>
                        </div>
                    ))}
                </div>
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">7. Pesquisar por data</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="startDate" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">A partir de:</label>
                        <input type="date" id="startDate" value={startDate} onChange={e => setStartDate(e.target.value)} disabled={isLoading} className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition dark:bg-slate-800 dark:text-slate-200"/>
                    </div>
                     <div>
                        <label htmlFor="endDate" className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">Até:</label>
                        <input type="date" id="endDate" value={endDate} onChange={e => setEndDate(e.target.value)} disabled={isLoading} className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition dark:bg-slate-800 dark:text-slate-200"/>
                    </div>
                </div>
            </div>
             <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">8. Opções Adicionais</label>
                <div className="mt-2 space-y-2">
                    <div className="relative flex items-start p-3 rounded-lg border border-slate-300 dark:border-slate-600">
                        <div className="flex h-5 items-center">
                            <input
                                id="jurisprudence"
                                aria-describedby="jurisprudence-description"
                                name="jurisprudence"
                                type="checkbox"
                                checked={jurisprudence}
                                onChange={(e) => setJurisprudence(e.target.checked)}
                                disabled={isLoading}
                                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 dark:border-slate-500 dark:bg-slate-700 dark:checked:bg-blue-500"
                            />
                        </div>
                        <div className="ml-3 text-sm">
                            <label htmlFor="jurisprudence" className="font-medium text-slate-900 dark:text-slate-200">
                                Incluir jurisprudência, entendimentos dos tribunais e súmulas vinculantes
                            </label>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-200 dark:border-slate-700 mt-4">
                 <button
                    type="button"
                    onClick={handleClearFilters}
                    disabled={isLoading}
                    className="text-sm px-3 py-1.5 rounded-md text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center gap-1.5"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Limpar Filtros
                </button>
            </div>
        </div>
    </div>


      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Consultando...
          </>
        ) : (
          'Consultar Legislação'
        )}
      </button>
    </form>
  );
};