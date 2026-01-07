'use client'
import React, { useRef } from 'react';
import Webcam from 'react-webcam';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Camera } from 'lucide-react';

interface CaptureImageProps {
  isOpen: boolean;
  onClose: () => void;
  setImage: (imageSrc: string) => void;  // Changed type to only accept string
}

const CaptureImage: React.FC<CaptureImageProps> = ({ isOpen, onClose, setImage }) => {
  const webcamRef = useRef<Webcam | null>(null);

  const captureImage = () => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      if (imageSrc) {  // Add null check
        setImage(imageSrc);
        onClose();
      }
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={() => onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            Take a selfie
          </DialogTitle>
        </DialogHeader>
        <div className="mt-4">
          <div className="relative aspect-video overflow-hidden rounded-lg">
            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className="w-full"
              videoConstraints={{
                facingMode: "user"
              }}
            />
          </div>
          <div className="mt-4 flex justify-center">
            <Button 
              onClick={captureImage}
              className="flex items-center gap-2"
            >
              <Camera className="h-4 w-4" />
              Capture Image
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CaptureImage;