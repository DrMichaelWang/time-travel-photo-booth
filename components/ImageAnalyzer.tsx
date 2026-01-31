
import React, { useState, useCallback } from 'react';
import { fileToBase64 } from '../services/geminiService';
import { ArrowUturnLeftIcon, DocumentMagnifyingGlassIcon, SparklesIcon } from './icons';

interface ImageAnalyzerProps {
    initialImage?: string | null;
    onAnalyze: (imageBase64: string) => Promise<string>;
    onBack: () => void;
}

const ImageAnalyzer: React.FC<ImageAnalyzerProps> = ({ initialImage, onAnalyze, onBack }) => {
    const [image, setImage] = useState<string | null>(initialImage || null);
    const [analysis, setAnalysis] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>('');

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setAnalysis('');
            setError('');
            setIsLoading(true);
            try {
                const base64 = await fileToBase64(file);
                setImage(base64);
            } catch (err) {
                setError('Failed to load image.');
            } finally {
                setIsLoading(false);
            }
        }
    };

    const performAnalysis = useCallback(async () => {
        if (!image) return;
        setIsLoading(true);
        setError('');
        setAnalysis('');
        try {
            const result = await onAnalyze(image);
            setAnalysis(result);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred during analysis.');
        } finally {
            setIsLoading(false);
        }
    }, [image, onAnalyze]);

    return (
        <div className="flex flex-col items-center justify-center p-4 w-full">
            <div className="flex items-center justify-between w-full max-w-4xl mb-4">
                <button onClick={onBack} className="p-2 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors">
                    <ArrowUturnLeftIcon className="w-6 h-6" />
                </button>
                <h2 className="text-3xl font-bold text-amber-50 text-center flex-grow">Analyze an Image</h2>
                <div className="w-10"></div>
            </div>

            <div className="w-full max-w-4xl flex flex-col md:flex-row gap-6">
                <div className="md:w-1/2 w-full flex flex-col items-center gap-4">
                    {image ? (
                        <img src={image} alt="For analysis" className="rounded-lg shadow-lg w-full object-contain border-2 border-gray-700" />
                    ) : (
                         <div className="w-full aspect-video bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center">
                            <p className="text-gray-400">Upload an image to begin</p>
                        </div>
                    )}
                     <input
                        type="file"
                        id="imageUpload"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                    />
                    <label htmlFor="imageUpload" className="cursor-pointer bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-full transition-colors w-full text-center">
                        {image ? 'Change Image' : 'Upload Image'}
                    </label>
                </div>
                <div className="md:w-1/2 w-full flex flex-col">
                    <button onClick={performAnalysis} disabled={!image || isLoading} className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-500 text-white font-bold py-3 px-4 rounded-lg transition-colors mb-4">
                        <DocumentMagnifyingGlassIcon className="w-5 h-5"/>
                        {isLoading ? 'Analyzing...' : 'Analyze Image'}
                    </button>
                    <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 h-96 overflow-y-auto">
                        {isLoading && !analysis && (
                            <div className="flex flex-col items-center justify-center h-full text-gray-400">
                                <SparklesIcon className="w-8 h-8 animate-pulse mb-2" />
                                <p>Gemini is thinking...</p>
                            </div>
                        )}
                        {error && <p className="text-red-400">{error}</p>}
                        {analysis && <p className="text-gray-200 whitespace-pre-wrap">{analysis}</p>}
                        {!isLoading && !error && !analysis && (
                            <p className="text-gray-500">Analysis results will appear here.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageAnalyzer;
