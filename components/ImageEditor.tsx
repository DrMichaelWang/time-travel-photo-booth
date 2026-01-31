
import React, { useState } from 'react';
import { ArrowUturnLeftIcon, SparklesIcon } from './icons';

interface ImageEditorProps {
    image: string;
    onEdit: (prompt: string) => void;
    onBack: () => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ image, onEdit, onBack }) => {
    const [prompt, setPrompt] = useState('');
    const popularPrompts = [
        "Add a retro filter",
        "Make it black and white",
        "Add a sun flare",
        "Give me a funny hat",
        "Change the background to a futuristic city",
    ];

    const handlePromptSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (prompt.trim()) {
            onEdit(prompt.trim());
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-full p-4 w-full">
            <div className="flex items-center justify-between w-full max-w-4xl mb-4">
                <button onClick={onBack} className="p-2 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors">
                    <ArrowUturnLeftIcon className="w-6 h-6" />
                </button>
                <h2 className="text-3xl font-bold text-amber-50 text-center flex-grow">Edit Your Masterpiece</h2>
                <div className="w-10"></div>
            </div>
            <div className="w-full max-w-4xl flex flex-col md:flex-row gap-6">
                <div className="md:w-1/2 w-full">
                    <img src={image} alt="Image to edit" className="rounded-lg shadow-lg w-full object-contain border-2 border-gray-700" />
                </div>
                <div className="md:w-1/2 w-full flex flex-col">
                    <form onSubmit={handlePromptSubmit} className="flex flex-col gap-4">
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g., 'Add a monocle' or 'Change the style to oil painting'"
                            className="w-full p-3 bg-gray-800 border-2 border-gray-600 rounded-lg focus:ring-amber-500 focus:border-amber-500 transition text-white h-24 resize-none"
                        />
                        <button type="submit" disabled={!prompt.trim()} className="flex items-center justify-center gap-2 w-full bg-amber-600 hover:bg-amber-700 disabled:bg-gray-500 text-white font-bold py-3 px-4 rounded-lg transition-colors">
                            <SparklesIcon className="w-5 h-5"/>
                            Generate Edit
                        </button>
                    </form>
                    <div className="mt-4">
                        <h3 className="text-lg font-semibold text-gray-300 mb-2">Or try one of these ideas:</h3>
                        <div className="flex flex-wrap gap-2">
                            {popularPrompts.map((p) => (
                                <button key={p} onClick={() => setPrompt(p)} className="bg-gray-700 hover:bg-gray-600 text-sm text-gray-200 py-1 px-3 rounded-full transition-colors">
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageEditor;
