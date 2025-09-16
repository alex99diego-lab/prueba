import React, { useState, useEffect } from 'react';
import type { User, ParticipantStatus, Metric, AdminParticipantStatus } from '../types';
import Spinner from './Spinner';
import { getDashboardData, getMetricsData, getAdminDashboardData } from '../services/googleSheetService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LabelList } from 'recharts';

interface DashboardScreenProps {
  user: User;
  onSelectParticipant: (participant: ParticipantStatus) => void;
}

const DashboardScreen: React.FC<DashboardScreenProps> = ({ user, onSelectParticipant }) => {
  // State for Jurado view
  const [participantsStatus, setParticipantsStatus] = useState<ParticipantStatus[]>([]);
  // State for Admin view
  const [adminData, setAdminData] = useState<AdminParticipantStatus[]>([]);
  const [metricsData, setMetricsData] = useState<Metric[]>([]);
  
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isMetricsLoading, setIsMetricsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [metricsError, setMetricsError] = useState<string>('');
  const [view, setView] = useState<'list' | 'metrics'>('list');

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError('');
      try {
        if (user.role === 'Administrador') {
            const data = await getAdminDashboardData();
            setAdminData(data);
        } else { // Jurado
            const data = await getDashboardData(user.id);
            setParticipantsStatus(data);
        }
      } catch (err) {
        setError('No se pudieron cargar los datos.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [user.id, user.role]);

  useEffect(() => {
    // Only fetch metrics if the view is set to metrics and user is an admin
    if (view === 'metrics' && user.role === 'Administrador') {
      const fetchMetrics = async () => {
        try {
          setIsMetricsLoading(true);
          setMetricsError('');
          const data = await getMetricsData();
          setMetricsData(data);
        } catch (err) {
          setMetricsError('No se pudieron cargar los datos de las métricas.');
          console.error(err);
        } finally {
          setIsMetricsLoading(false);
        }
      };
      fetchMetrics();
    }
  }, [view, user.role]);

  if (isLoading) {
    return <div className="flex justify-center items-center h-64"><Spinner /></div>;
  }

  if (error) {
    return <div className="text-center text-red-500">{error}</div>;
  }
  
  const renderJuradoView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {participantsStatus.map((p) => (
        <div key={p.id} className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
            <div className="p-5">
            <div className="flex justify-between items-start">
                <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200">
                    {p.department}
                </span>
                {p.evaluation ? (
                    <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-green-600 bg-green-200">
                        Completado
                    </span>
                ) : (
                    <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-yellow-600 bg-yellow-200">
                        Pendiente
                    </span>
                )}
            </div>
            <h3 className="text-xl font-bold text-gray-800 mt-3">{p.name}</h3>
            {p.evaluation && <p className="text-gray-600 text-sm mt-1">Tu Puntuación: {p.evaluation.totalScore}</p>}
            </div>
            <div className="px-5 py-3 bg-gray-50">
            <button
                onClick={() => onSelectParticipant(p)}
                className={`w-full font-bold py-2 px-4 rounded-full text-white transition duration-300 ${p.evaluation ? 'bg-gray-400 hover:bg-gray-500' : 'bg-[#00b0f0] hover:bg-[#009ad8]'}`}
            >
                {p.evaluation ? 'Ver Evaluación' : 'Evaluar'}
            </button>
            </div>
        </div>
        ))}
    </div>
  );

  const renderAdminView = () => (
    <div className="space-y-6">
        {adminData.map((p) => (
            <div key={p.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-5">
                    <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-blue-600 bg-blue-200 mb-2">
                        {p.department}
                    </span>
                    <h3 className="text-xl font-bold text-gray-800">{p.name}</h3>
                </div>
                <div className="px-5 py-4 bg-gray-50 border-t">
                    <h4 className="font-semibold text-gray-700 mb-3">Estado de Evaluaciones de Jurados:</h4>
                    <ul className="space-y-2">
                        {p.evaluationStatus.length > 0 ? p.evaluationStatus.map(status => (
                            <li key={status.judgeName} className="flex justify-between items-center text-sm">
                                <span>{status.judgeName}</span>
                                {status.hasEvaluated ? (
                                    <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-green-600 bg-green-200">
                                        Completado
                                    </span>
                                ) : (
                                    <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-yellow-600 bg-yellow-200">
                                        Pendiente
                                    </span>
                                )}
                            </li>
                        )) : <p className="text-sm text-gray-500">No hay jurados asignados.</p>}
                    </ul>
                </div>
            </div>
        ))}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Panel de {user.role === 'Administrador' ? 'Supervisión' : 'Evaluación'}</h1>
        <p className="text-gray-600 mb-8">
            {user.role === 'Administrador' 
                ? 'Supervise el progreso de las evaluaciones de los jurados.' 
                : 'Seleccione un participante para evaluar o revise las métricas.'}
        </p>
        
        <div className="mb-6 border-b border-gray-200">
            <nav className="flex space-x-4" aria-label="Tabs">
                <button onClick={() => setView('list')} className={`px-3 py-2 font-medium text-sm rounded-t-md ${view === 'list' ? 'border-b-2 border-pink-500 text-pink-600' : 'text-gray-500 hover:text-gray-700'}`}>
                    Lista de Participantes
                </button>
                {user.role === 'Administrador' && (
                  <button onClick={() => setView('metrics')} className={`px-3 py-2 font-medium text-sm rounded-t-md ${view === 'metrics' ? 'border-b-2 border-pink-500 text-pink-600' : 'text-gray-500 hover:text-gray-700'}`}>
                      Métricas
                  </button>
                )}
            </nav>
        </div>

        {view === 'list' && (user.role === 'Administrador' ? renderAdminView() : renderJuradoView())}

        {view === 'metrics' && user.role === 'Administrador' && (
            <div className="bg-white p-6 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Promedio de Puntuaciones por Participante</h2>
                {isMetricsLoading && <div className="flex justify-center items-center h-64"><Spinner /></div>}
                {metricsError && <div className="text-center text-red-500">{metricsError}</div>}
                {!isMetricsLoading && !metricsError && (
                  <>
                    {metricsData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={400}>
                            <BarChart data={metricsData.map(m => ({...m, shortName: `P${m.participantId}`}))} margin={{ top: 20, right: 20, left: 10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="shortName" />
                                <YAxis domain={[0, 30]}/>
                                <Tooltip
                                    content={({ active, payload, label }) => {
                                        if (active && payload && payload.length) {
                                            const data = payload[0].payload;
                                            return (
                                            <div className="bg-white p-3 border rounded-md shadow-lg">
                                                <p className="font-bold">{`${data.shortName}: ${data.name}`}</p>
                                                <p className="text-blue-600">{`Promedio: ${data.averageScore.toFixed(2)}`}</p>
                                                <p className="text-sm text-gray-500">{`Basado en ${data.evaluationCount} evaluacion(es)`}</p>
                                            </div>
                                            );
                                        }
                                        return null;
                                    }}
                                />
                                <Legend />
                                <Bar dataKey="averageScore" name="Puntuación Promedio" fill="#ec4899">
                                  <LabelList dataKey="averageScore" position="top" formatter={(value: number) => value.toFixed(1)} />
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="text-gray-500">Aún no hay evaluaciones completadas para mostrar métricas.</p>
                    )}
                  </>
                )}
            </div>
        )}
    </div>
  );
};

export default DashboardScreen;