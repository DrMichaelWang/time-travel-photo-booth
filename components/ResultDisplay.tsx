
import React from 'react';
import { ArrowUturnLeftIcon, PencilSquareIcon, DocumentMagnifyingGlassIcon } from './icons';

interface ResultDisplayProps {
  image: string;
  onRestart: () => void;
  onEdit: () => void;
  onAnalyze: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ image, onRestart, onEdit, onAnalyze }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 w-full">
        <h2 className="text-3xl font-bold text-amber-50 mb-4 text-center">Behold! Your Journey Through Time!</h2>
        <div className="w-full max-w-2xl aspect-auto bg-gray-800 rounded-lg shadow-lg overflow-hidden border-4 border-gray-700">
            <img src={image} alt="Generated time-travel" className="w-full h-full object-contain" />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
            <button onClick={onRestart} className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-full transition-colors">
                <ArrowUturnLeftIcon className="w-5 h-5"/>
                Start New Journey
            </button>
             <button onClick={onEdit} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-full transition-colors">
                <PencilSquareIcon className="w-5 h-5"/>
                Edit with AI
            </button>
            <button onClick={onAnalyze} className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-full transition-colors">
                <DocumentMagnifyingGlassIcon className="w-5 h-5"/>
                Analyze Image
            </button>
        </div>
    </div>
  );
};

export default ResultDisplay;
