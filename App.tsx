
import React, { useState, useCallback, FC } from 'react';
import { Scene } from './types';
import CameraCapture from './components/CameraCapture';
import SceneSelector from './components/SceneSelector';
import ResultDisplay from './components/ResultDisplay';
import ImageEditor from './components/ImageEditor';
import ImageAnalyzer from './components/ImageAnalyzer';
import { generateTimeTravelImage, editImage, analyzeImage } from './services/geminiService';
import { SparklesIcon, ArrowUturnLeftIcon, CameraIcon, PencilSquareIcon, DocumentMagnifyingGlassIcon } from './components/icons';


type AppState = 'welcome' | 'capture' | 'select_scene' | 'generating' | 'result' | 'editing' | 'analyzing' | 'error';

const Welcome: FC<{ onStart: () => void }> = ({ onStart }) => (
    <div className="text-center p-8 flex flex-col items-center justify-center h-full">
        <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-bold text-amber-50 mb-4">Time-Travel Photo Booth</h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
                Step into the past! Take a photo and let our AI-powered time machine place you in iconic historical moments. Edit your creation or analyze any image with the power of Gemini.
            </p>
            <button
                onClick={onStart}
                className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 px-8 rounded-full text-xl transition-transform transform hover:scale-105 shadow-lg flex items-center gap-2 mx-auto"
            >
                <CameraIcon />
                Start Your Journey
            </button>
        </div>
    </div>
);

const Generator: FC<{ status: string }> = ({ status }) => (
    <div className="flex flex-col items-center justify-center text-center h-full p-4">
        <SparklesIcon className="w-16 h-16 text-amber-500 animate-pulse mb-4" />
        <h2 className="text-3xl font-bold text-amber-50 mb-2">Traveling Through Time...</h2>
        <p className="text-gray-300">{status}</p>
    </div>
);

const ErrorDisplay: FC<{ message: string; onRetry: () => void }> = ({ message, onRetry }) => (
    <div className="flex flex-col items-center justify-center text-center h-full p-4">
        <h2 className="text-3xl font-bold text-red-500 mb-2">A Glitch in the Timeline!</h2>
        <p className="text-gray-300 mb-6">{message}</p>
        <button
            onClick={onRetry}
            className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-6 rounded-full transition-transform transform hover:scale-105 flex items-center gap-2"
        >
            <ArrowUturnLeftIcon />
            Try Again
        </button>
    </div>
);


export default function App() {
    const [appState, setAppState] = useState<AppState>('welcome');
    const [userPhoto, setUserPhoto] = useState<string | null>(null);
    const [selectedScene, setSelectedScene] = useState<Scene | null>(null);
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [imageToEdit, setImageToEdit] = useState<string | null>(null);
    const [imageToAnalyze, setImageToAnalyze] = useState<string | null>(null);
    const [generatorStatus, setGeneratorStatus] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handlePhotoTaken = (photoDataUrl: string) => {
        setUserPhoto(photoDataUrl);
        setAppState('select_scene');
    };

    const handleSceneSelected = async (scene: Scene) => {
        if (!userPhoto) {
            setErrorMessage('User photo is missing. Please capture your photo again.');
            setAppState('error');
            return;
        }
        setSelectedScene(scene);
        setAppState('generating');
        try {
            setGeneratorStatus('Warming up the time circuits...');
            const result = await generateTimeTravelImage(userPhoto, scene.imageUrl);
            setGeneratedImage(result);
            setAppState('result');
        } catch (error) {
            console.error('Error generating time-travel image:', error);
            setErrorMessage(error instanceof Error ? error.message : 'An unknown error occurred during image generation.');
            setAppState('error');
        }
    };

    const handleEdit = async (prompt: string) => {
        if (!imageToEdit) return;
        setAppState('generating');
        try {
            setGeneratorStatus(`Applying your edit: "${prompt}"...`);
            const result = await editImage(imageToEdit, prompt);
            setGeneratedImage(result);
            setImageToEdit(null);
            setAppState('result');
        } catch (error) {
            console.error('Error editing image:', error);
            setErrorMessage(error instanceof Error ? error.message : 'An unknown error occurred while editing the image.');
            setAppState('error');
        }
    };
    
    const handleStartEditing = (image: string) => {
        setImageToEdit(image);
        setAppState('editing');
    };
    
    const handleStartAnalyzing = (image: string) => {
        setImageToAnalyze(image);
        setAppState('analyzing');
    };

    const handleReset = () => {
        setUserPhoto(null);
        setSelectedScene(null);
        setGeneratedImage(null);
        setImageToEdit(null);
        setImageToAnalyze(null);
        setErrorMessage('');
        setAppState('welcome');
    };

    const renderContent = () => {
        switch (appState) {
            case 'welcome':
                return <Welcome onStart={() => setAppState('capture')} />;
            case 'capture':
                return <CameraCapture onPhotoTaken={handlePhotoTaken} onBack={handleReset} />;
            case 'select_scene':
                return <SceneSelector onSceneSelected={handleSceneSelected} onBack={() => setAppState('capture')} />;
            case 'generating':
                return <Generator status={generatorStatus} />;
            case 'result':
                return generatedImage && (
                    <ResultDisplay
                        image={generatedImage}
                        onRestart={handleReset}
                        onEdit={() => handleStartEditing(generatedImage)}
                        onAnalyze={() => handleStartAnalyzing(generatedImage)}
                    />
                );
            case 'editing':
                return imageToEdit && (
                    <ImageEditor 
                        image={imageToEdit} 
                        onEdit={handleEdit}
                        onBack={() => setAppState('result')}
                    />
                );
            case 'analyzing':
                 return (
                    <ImageAnalyzer 
                        initialImage={imageToAnalyze}
                        onAnalyze={analyzeImage}
                        onBack={() => imageToAnalyze && generatedImage && imageToAnalyze === generatedImage ? setAppState('result') : handleReset()}
                    />
                );
            case 'error':
                return <ErrorDisplay message={errorMessage} onRetry={handleReset} />;
            default:
                return <Welcome onStart={() => setAppState('capture')} />;
        }
    };

    return (
        <main className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-5xl mx-auto flex-grow flex flex-col">
                {renderContent()}
            </div>
            <footer className="w-full text-center text-gray-500 text-sm p-4">
                Powered by Gemini API
            </footer>
        </main>
    );
}
