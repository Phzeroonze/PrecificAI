import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Copy, Eye, ArrowRight } from 'lucide-react';
import { CalculationResult } from '../types';

const History = () => {
  const navigate = useNavigate();
  const [history, setHistory] = useState<CalculationResult[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('precifiqai_history');
    if (stored) {
      setHistory(JSON.parse(stored).reverse());
    }
  }, []);

  const handleDelete = (id: string) => {
    const newHistory = history.filter(h => h.id !== id);
    setHistory(newHistory);
    localStorage.setItem('precifiqai_history', JSON.stringify(newHistory.reverse()));
  };

  const handleDuplicate = (item: CalculationResult) => {
    navigate('/painel', { state: { prefill: item.input } });
  };

  const handleView = (item: CalculationResult) => {
    navigate('/resultado', { state: { input: item.input } });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
         <h1 className="text-3xl font-heading font-bold">Histórico</h1>
         <button onClick={() => navigate('/painel')} className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-colors">
            Novo Cálculo <ArrowRight className="w-4 h-4 ml-1" />
         </button>
      </div>
      
      {history.length === 0 ? (
        <div className="text-center py-20 bg-surface/30 rounded-2xl border border-gray-800">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-800 rounded-full mb-4">
                <Copy className="w-8 h-8 text-gray-600" />
            </div>
            <p className="text-gray-500 text-lg">Nenhum cálculo salvo ainda.</p>
            <button onClick={() => navigate('/painel')} className="mt-4 text-primary hover:text-accent transition-colors">Começar seu primeiro cálculo agora</button>
        </div>
      ) : (
        <div className="bg-surface border border-gray-800 rounded-2xl overflow-hidden shadow-lg">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                        <tr className="bg-gray-900/50 border-b border-gray-700 text-gray-400 text-sm uppercase">
                            <th className="p-4 font-medium">Produto</th>
                            <th className="p-4 font-medium">Preço</th>
                            <th className="p-4 font-medium">Lucro Líquido</th>
                            <th className="p-4 font-medium">Data</th>
                            <th className="p-4 font-medium text-center">Ações</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {history.map(item => (
                            <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                                <td className="p-4">
                                    <div className="font-bold text-white">{item.input.name}</div>
                                    <div className="text-xs text-gray-500">{item.input.platform} • {item.input.mode === 'Definir Margem Desejada (%)' ? 'Margem Alvo' : 'Preço Fixo'}</div>
                                </td>
                                <td className="p-4">
                                    <span className="text-white font-bold">R$ {item.sellingPrice.toFixed(2)}</span>
                                </td>
                                <td className="p-4">
                                    <span className={`${item.netProfit > 0 ? 'text-green-400' : 'text-red-500'} font-medium`}>
                                        R$ {item.netProfit.toFixed(2)}
                                    </span>
                                </td>
                                <td className="p-4 text-sm text-gray-400">
                                    {new Date(item.timestamp).toLocaleDateString('pt-BR')}
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center justify-center space-x-3">
                                        <button onClick={() => handleView(item)} className="text-gray-400 hover:text-accent transition-colors p-2 hover:bg-white/5 rounded-lg tooltip" title="Ver Detalhes"><Eye size={18} /></button>
                                        <button onClick={() => handleDuplicate(item)} className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-lg tooltip" title="Usar como base"><Copy size={18} /></button>
                                        <button onClick={() => handleDelete(item.id)} className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-900/20 rounded-lg tooltip" title="Excluir"><Trash2 size={18} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      )}
    </div>
  );
};

export default History;