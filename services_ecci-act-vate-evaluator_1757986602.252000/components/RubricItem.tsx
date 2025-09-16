
import React from 'react';
import type { RubricCriterion, Score } from '../types';

interface RubricItemProps {
  criterion: RubricCriterion;
  selectedScore: Score;
  onScoreChange: (criterionId: string, score: Score) => void;
  disabled: boolean;
}

const ScoreButton: React.FC<{
    level: 'min' | 'med' | 'max';
    points: 1 | 3 | 5;
    description: string;
    isSelected: boolean;
    onClick: () => void;
    disabled: boolean;
}> = ({ level, points, description, isSelected, onClick, disabled }) => {
    
    const colors = {
        min: 'border-red-400 bg-red-50 text-red-800',
        med: 'border-yellow-400 bg-yellow-50 text-yellow-800',
        max: 'border-green-400 bg-green-50 text-green-800',
    };
    
    const selectedColors = {
        min: 'bg-red-500 text-white',
        med: 'bg-yellow-500 text-white',
        max: 'bg-green-500 text-white',
    };
    
    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`w-full text-left p-4 border-l-4 rounded-r-lg transition-all duration-300 ${isSelected ? selectedColors[level] : colors[level]} ${disabled ? 'opacity-75 cursor-not-allowed' : 'hover:shadow-md transform hover:-translate-y-0.5'}`}
        >
            <div className="flex justify-between items-center mb-1">
                <span className="font-bold">{points} Punto{points > 1 ? 's' : ''}</span>
            </div>
            <p className="text-sm">{description}</p>
        </button>
    );
};

const RubricItem: React.FC<RubricItemProps> = ({ criterion, selectedScore, onScoreChange, disabled }) => {
    
    const handleSelect = (level: 'min' | 'med' | 'max') => {
        if (disabled) return;
        onScoreChange(criterion.id, { level, points: criterion.levels[level].points });
    };

    return (
        <div className="border-t pt-6">
            <h3 className="text-lg font-bold text-gray-700 mb-4">{criterion.title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ScoreButton
                    level="min"
                    points={1}
                    description={criterion.levels.min.description}
                    isSelected={selectedScore.level === 'min'}
                    onClick={() => handleSelect('min')}
                    disabled={disabled}
                />
                 <ScoreButton
                    level="med"
                    points={3}
                    description={criterion.levels.med.description}
                    isSelected={selectedScore.level === 'med'}
                    onClick={() => handleSelect('med')}
                    disabled={disabled}
                />
                 <ScoreButton
                    level="max"
                    points={5}
                    description={criterion.levels.max.description}
                    isSelected={selectedScore.level === 'max'}
                    onClick={() => handleSelect('max')}
                    disabled={disabled}
                />
            </div>
        </div>
    );
};

export default RubricItem;