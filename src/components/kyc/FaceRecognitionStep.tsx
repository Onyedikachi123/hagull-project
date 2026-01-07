import { useFormContext } from "react-hook-form";
import { useState, useRef, useEffect } from "react";

type FaceRecognitionState = 'initial' | 'loading' | 'capturing' | 'completed' | 'failed';

// Option 1: Simple photo capture approach
const SimpleFaceRecognitionStep = () => {
  const { setValue, watch } = useFormContext();
  const [recognitionState, setRecognitionState] = useState<FaceRecognitionState>('initial');
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImages, setCapturedImages] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const steps = [
    { title: "Front face photo", prompt: "Look straight at the camera" },
    { title: "Smile photo", prompt: "Please smile" },
    { title: "Side profile", prompt: "Turn your head slightly to the right" }
  ];

  const completed = watch("faceRecognition.completed");

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [stream]);

  const startCamera = async () => {
    try {
      const constraints = {
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user'
        }
      };
      
      const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(mediaStream);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      
      return true;
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Camera access is required. Please allow camera access and try again.');
      return false;
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext('2d');
    
    if (!context) return;
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = canvas.toDataURL('image/jpeg', 0.8);
    
    setCapturedImages(prev => [...prev, imageData]);
    
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      completeRecognition();
    }
  };

  const completeRecognition = () => {
    setRecognitionState('completed');
    setValue("faceRecognition.completed", true);
    
    // Stop camera
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const startRecognition = async () => {
    setRecognitionState('loading');
    
    const cameraStarted = await startCamera();
    if (!cameraStarted) {
      setRecognitionState('failed');
      return;
    }
    
    setTimeout(() => {
      setRecognitionState('capturing');
    }, 1000);
  };

  const resetRecognition = () => {
    setRecognitionState('initial');
    setCapturedImages([]);
    setCurrentStep(0);
    setValue("faceRecognition.completed", false);
    
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  return (
    <div className="max-w-md mx-auto text-center">
      <h1 className="text-2xl font-semibold mb-4">Face Verification</h1>
      
      <p className="text-gray-600 text-sm mb-8 max-w-xs mx-auto leading-relaxed">
        Take 3 photos for identity verification. Follow the instructions for each photo.
      </p>
      
      <div className="flex flex-col items-center">
        {/* Camera view */}
        {['loading', 'capturing'].includes(recognitionState) && (
          <div className="relative mb-4">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="w-64 h-64 object-cover rounded-lg"
            />
            
            {recognitionState === 'capturing' && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-70 text-white px-3 py-1 rounded text-sm">
                {steps[currentStep].prompt}
              </div>
            )}
          </div>
        )}

        {/* Progress indicator */}
        {recognitionState === 'capturing' && (
          <div className="mb-4 w-full max-w-md">
            <div className="flex justify-between mb-2">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex-1 text-xs px-2 py-1 mx-1 rounded ${
                    index < currentStep
                      ? 'bg-green-100 text-green-700'
                      : index === currentStep
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {index < capturedImages.length ? '✓' : index + 1}. {step.title}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Captured images preview */}
        {capturedImages.length > 0 && (
          <div className="flex space-x-2 mb-4">
            {capturedImages.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Capture ${index + 1}`}
                className="w-16 h-16 object-cover rounded border-2 border-green-400"
              />
            ))}
          </div>
        )}

        {/* Completion state */}
        {recognitionState === 'completed' && (
          <div className="flex items-center justify-center w-64 h-64 mb-4">
            <div className="text-center">
              <div className="text-6xl text-green-500 mb-4">✓</div>
              <p className="text-green-600 font-medium">Verification Complete</p>
              <p className="text-sm text-gray-600 mt-2">{capturedImages.length} photos captured</p>
            </div>
          </div>
        )}

        {/* Action buttons */}
        {recognitionState === 'initial' && (
          <button
            type="button"
            onClick={startRecognition}
            className="px-8 py-3 bg-[#0197B2] text-white rounded-lg font-medium hover:bg-[#0197B2]/90 transition-colors"
          >
            Start Verification
          </button>
        )}

        {recognitionState === 'loading' && (
          <button
            type="button"
            disabled
            className="px-8 py-3 bg-gray-400 text-white rounded-lg font-medium cursor-not-allowed"
          >
            Starting Camera...
          </button>
        )}

        {recognitionState === 'capturing' && (
          <div className="space-y-3">
            <button
              type="button"
              onClick={capturePhoto}
              className="px-8 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors"
            >
              Capture Photo ({currentStep + 1}/{steps.length})
            </button>
            <button
              type="button"
              onClick={resetRecognition}
              className="px-6 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors text-sm"
            >
              Cancel
            </button>
          </div>
        )}

        {recognitionState === 'completed' && (
          <button
            type="button"
            onClick={resetRecognition}
            className="px-8 py-3 bg-gray-500 text-white rounded-lg font-medium hover:bg-gray-600 transition-colors"
          >
            Retake Photos
          </button>
        )}

        {recognitionState === 'failed' && (
          <div className="text-center">
            <p className="text-red-600 mb-4">Camera access failed</p>
            <button
              type="button"
              onClick={resetRecognition}
              className="px-8 py-3 bg-[#0197B2] text-white rounded-lg font-medium hover:bg-[#0197B2]/90 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

// Option 2: Timer-based automatic capture
const TimerBasedFaceRecognition = () => {
  const { setValue, watch } = useFormContext();
  const [recognitionState, setRecognitionState] = useState<FaceRecognitionState>('initial');
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [countdown, setCountdown] = useState<number>(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [capturedImages, setCapturedImages] = useState<string[]>([]);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const countdownRef = useRef<NodeJS.Timeout | null>(null);
  
  const steps = [
    { title: "Look straight", duration: 3 },
    { title: "Smile", duration: 3 },
    { title: "Turn slightly right", duration: 3 }
  ];

  const completed = watch("faceRecognition.completed");

  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
      }
    };
  }, [stream]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 640, height: 480 }
      });
      setStream(mediaStream);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
      
      return true;
    } catch (error) {
      console.error('Error accessing camera:', error);
      return false;
    }
  };

  const startCountdown = (duration: number) => {
    setCountdown(duration);
    
    countdownRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          capturePhoto();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const capturePhoto = () => {
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
    }
    
    if (!videoRef.current || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const context = canvas.getContext('2d');
    
    if (!context) return;
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const imageData = canvas.toDataURL('image/jpeg', 0.8);
    
    setCapturedImages(prev => [...prev, imageData]);
    
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setTimeout(() => {
        startCountdown(steps[currentStep + 1].duration);
      }, 1000);
    } else {
      completeRecognition();
    }
  };

  const completeRecognition = () => {
    setRecognitionState('completed');
    setValue("faceRecognition.completed", true);
    
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const startRecognition = async () => {
    setRecognitionState('loading');
    
    const cameraStarted = await startCamera();
    if (!cameraStarted) {
      setRecognitionState('failed');
      return;
    }
    
    setTimeout(() => {
      setRecognitionState('capturing');
      startCountdown(steps[0].duration);
    }, 1000);
  };

  const resetRecognition = () => {
    setRecognitionState('initial');
    setCapturedImages([]);
    setCurrentStep(0);
    setCountdown(0);
    setValue("faceRecognition.completed", false);
    
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
    }
    
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  return (
    <div className="max-w-md mx-auto text-center">
      <h1 className="text-2xl font-semibold mb-4">Face Verification</h1>
      
      <p className="text-gray-600 text-sm mb-8 max-w-xs mx-auto leading-relaxed">
        Follow the instructions. Photos will be taken automatically after the countdown.
      </p>
      
      <div className="flex flex-col items-center">
        {['loading', 'capturing'].includes(recognitionState) && (
          <div className="relative mb-4">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="w-64 h-64 object-cover rounded-lg"
            />
            
            {recognitionState === 'capturing' && (
              <>
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-70 text-white px-3 py-1 rounded text-sm">
                  {steps[currentStep].title}
                </div>
                
                {countdown > 0 && (
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-6xl font-bold text-white bg-black bg-opacity-50 rounded-full w-24 h-24 flex items-center justify-center">
                    {countdown}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {recognitionState === 'capturing' && (
          <div className="mb-4 text-sm text-gray-600">
            Step {currentStep + 1} of {steps.length}
          </div>
        )}

        {capturedImages.length > 0 && (
          <div className="flex space-x-2 mb-4">
            {capturedImages.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Capture ${index + 1}`}
                className="w-16 h-16 object-cover rounded border-2 border-green-400"
              />
            ))}
          </div>
        )}

        {recognitionState === 'completed' && (
          <div className="flex items-center justify-center w-64 h-64 mb-4">
            <div className="text-center">
              <div className="text-6xl text-green-500 mb-4">✓</div>
              <p className="text-green-600 font-medium">Verification Complete</p>
            </div>
          </div>
        )}

        {/* Action buttons */}
        {recognitionState === 'initial' && (
          <button
            type="button"
            onClick={startRecognition}
            className="px-8 py-3 bg-[#0197B2] text-white rounded-lg font-medium hover:bg-[#0197B2]/90 transition-colors"
          >
            Start Auto-Capture
          </button>
        )}

        {recognitionState === 'capturing' && (
          <button
            type="button"
            onClick={resetRecognition}
            className="px-6 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
          >
            Cancel
          </button>
        )}

        {['completed', 'failed'].includes(recognitionState) && (
          <button
            type="button"
            onClick={resetRecognition}
            className="px-8 py-3 bg-gray-500 text-white rounded-lg font-medium hover:bg-gray-600 transition-colors"
          >
            {recognitionState === 'failed' ? 'Try Again' : 'Retake Photos'}
          </button>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

// Export the simple version by default
export default SimpleFaceRecognitionStep;