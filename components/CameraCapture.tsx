
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { CameraIcon, ArrowPathIcon, ArrowUturnLeftIcon } from './icons';

interface CameraCaptureProps {
  onPhotoTaken: (photoDataUrl: string) => void;
  onBack: () => void;
}

const CameraCapture: React.FC<CameraCaptureProps> = ({ onPhotoTaken, onBack }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');

  const startCamera = useCallback(async (mode: 'user' | 'environment') => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    try {
      const newStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: mode },
      });
      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
      setError(null);
    } catch (err) {
      console.error("Error accessing camera:", err);
      setError("Could not access the camera. Please check permissions and try again.");
    }
  }, [stream]);

  useEffect(() => {
    startCamera(facingMode);
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
     // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [facingMode]);

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (video && canvas) {
      const context = canvas.getContext('2d');
      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/jpeg');
        onPhotoTaken(dataUrl);
      }
    }
  };
  
  const toggleCamera = () => {
      setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  }

  return (
    <div className="flex flex-col items-center justify-center h-full p-4 w-full">
        <h2 className="text-3xl font-bold text-amber-50 mb-4 text-center">Capture Your Portrait</h2>
        <div className="relative w-full max-w-lg aspect-square bg-gray-800 rounded-lg shadow-lg overflow-hidden border-4 border-gray-700">
            {error ? (
                <div className="flex items-center justify-center h-full text-red-400 p-4">{error}</div>
            ) : (
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover transform -scale-x-100"></video>
            )}
            <canvas ref={canvasRef} className="hidden"></canvas>
        </div>
        <div className="flex items-center justify-center space-x-4 mt-6">
            <button onClick={onBack} className="p-3 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors">
                <ArrowUturnLeftIcon className="w-6 h-6"/>
            </button>
            <button onClick={handleCapture} className="p-5 bg-amber-600 rounded-full hover:bg-amber-700 transition-colors transform hover:scale-110 shadow-lg">
                <CameraIcon className="w-8 h-8"/>
            </button>
            <button onClick={toggleCamera} className="p-3 bg-gray-700 rounded-full hover:bg-gray-600 transition-colors">
                <ArrowPathIcon className="w-6 h-6"/>
            </button>
        </div>
    </div>
  );
};

export default CameraCapture;
