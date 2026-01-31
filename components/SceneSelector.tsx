
import React from 'react';
import { Scene } from '../types';
import { HISTORICAL_SCENES } from '../constants';
import { ArrowUturnLeftIcon } from './icons';

interface SceneSelectorProps {
  onSceneSelected: (scene: Scene) => void;
  onBack: () => void;
}

const SceneSelector: React.FC<SceneSelectorProps> = ({ onSceneSelected, onBack }) => {
  return (
    <div className="flex flex-col items-center w-full p-4">
      <div className="flex items-center justify-between w-full max-w-4xl mb-6">
         <button onClick={onBack} className="p-2 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors">
            <ArrowUturnLeftIcon className="w-6 h-6" />
        </button>
        <h2 className="text-3xl md:text-4xl font-bold text-amber-50 text-center flex-grow">Choose Your Destination</h2>
        <div className="w-10"></div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl">
        {HISTORICAL_SCENES.map((scene) => (
          <div
            key={scene.id}
            onClick={() => onSceneSelected(scene)}
            className="group relative cursor-pointer overflow-hidden rounded-lg shadow-lg transform transition-transform hover:scale-105 border-2 border-transparent hover:border-amber-500"
          >
            <img src={scene.imageUrl} alt={scene.title} className="w-full h-48 object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-50 group-hover:bg-opacity-70 transition-all duration-300 flex flex-col justify-end p-4">
              <h3 className="text-xl font-bold text-white">{scene.title}</h3>
              <p className="text-sm text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{scene.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SceneSelector;
