
import React, { useState, useCallback, useMemo } from 'react';
import type { User, Evaluation, EvaluationScores, Score, ParticipantStatus } from '../types';
import { RUBRIC_CRITERIA } from '../constants';
import VideoPlayer from './VideoPlayer';
import RubricItem from './RubricItem';
import Spinner from './Spinner';
import { saveEvaluation } from '../services/googleSheetService';

interface EvaluationScreenProps {
  participant: ParticipantStatus;
  user: User;
  onBack: () => void;
}

const createInitialScores = (existingEvaluation: Evaluation | null): EvaluationScores => {
    if (existingEvaluation?.scores) {
        return existingEvaluation.scores;
    }
    return RUBRIC_CRITERIA.reduce((acc, criterion) => {
        acc[criterion.id] = { level: null, points: 0 };
        return acc;
    }, {} as EvaluationScores);
};

const EvaluationScreen: React.FC<EvaluationScreenProps> = ({ participant, user, onBack }) => {
    const [scores, setScores] = useState<EvaluationScores>(() => createInitialScores(participant.evaluation));
    const [isReadOnly, setIsReadOnly] = useState<boolean>(!!participant.evaluation);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string>('');

    const totalScore = useMemo(() => {
        return Object.values(scores).reduce((sum, score: Score) => sum + score.points, 0);
    }, [scores]);
    
    const isFormComplete = useMemo(() => {
        return Object.values(scores).every(score => score.level !== null);
    }, [scores]);

    const handleScoreChange = useCallback((criterionId: string, score: Score) => {
        if (isReadOnly) return;
        setScores(prevScores => ({
            ...prevScores,
            [criterionId]: score,
        }));
    }, [isReadOnly]);
    
    const handleSubmit = async () => {
        if (!isFormComplete) {
            setSubmitError("Por favor, complete todos los campos de la rúbrica antes de enviar.");
            return;
        }
        setSubmitError('');
        setIsSubmitting(true);
        
        const evaluation: Evaluation = {
            participantId: participant.id,
            judgeId: user.id,
            scores: scores,
            totalScore: totalScore,
            lastUpdated: new Date().toISOString(),
        };

        try {
            await saveEvaluation(evaluation);
            onBack();
        } catch (error) {
            console.error("Failed to save evaluation:", error);
            setSubmitError("Hubo un error al guardar la evaluación. Por favor, intente de nuevo.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto">
            <button onClick={onBack} className="mb-6 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-full inline-flex items-center transition-colors">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
                Volver al Panel
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <h1 className="text-3xl font-bold text-gray-800">{participant.name}</h1>
                        <p className="text-md text-gray-500 mb-4">{participant.department}</p>
                        <VideoPlayer url={participant.videoUrl} />
                    </div>
                </div>

                <div className="lg:col-span-1 row-start-1 lg:row-start-auto">
                    <div className="bg-white p-6 rounded-lg shadow-lg sticky top-8">
                         {isReadOnly && (
                            <div className="text-center mb-4">
                                <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-green-600 bg-green-200">
                                    Evaluación Completada
                                </span>
                            </div>
                        )}
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Puntuación Total</h2>
                        <div className="text-6xl font-bold text-center text-[#00b0f0] mb-4">{totalScore}</div>
                    </div>
                </div>

                <div className="lg:col-span-3">
                    <div className="bg-white p-6 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Rúbrica de Evaluación</h2>
                        <div className="space-y-8">
                            {RUBRIC_CRITERIA.map((criterion) => (
                                <RubricItem
                                    key={criterion.id}
                                    criterion={criterion}
                                    selectedScore={scores[criterion.id]}
                                    onScoreChange={handleScoreChange}
                                    disabled={isReadOnly}
                                />
                            ))}
                        </div>
                        {!isReadOnly && (
                            <div className="mt-8 pt-6 border-t">
                                {submitError && <p className="text-red-500 text-center mb-4">{submitError}</p>}
                                <button
                                    onClick={handleSubmit}
                                    disabled={isSubmitting || !isFormComplete}
                                    className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 px-6 rounded-lg text-lg flex items-center justify-center transition duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Spinner />
                                            <span className="ml-2">Enviando...</span>
                                        </>
                                    ) : 'Guardar y Enviar Evaluación'}
                                </button>
                                {!isFormComplete && <p className="text-center text-sm text-gray-500 mt-2">Debe calificar todos los ítems para poder enviar.</p>}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EvaluationScreen;