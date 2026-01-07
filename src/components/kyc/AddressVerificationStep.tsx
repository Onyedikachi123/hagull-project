"use client";
import { useFormContext } from "react-hook-form";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";

declare global {
  interface Window {
    Persona: any;
  }
}

const AddressVerificationStep = () => {
  const { register, watch, setValue, formState: { errors } } = useFormContext();
  const [verificationStatus, setVerificationStatus] = useState<'idle' | 'pending' | 'completed' | 'failed'>('idle');
  const [personaClient, setPersonaClient] = useState<any>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [verificationMethod, setVerificationMethod] = useState<'persona' | 'manual'>('persona');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const documentType = watch("addressVerification.documentType");
  const governmentCountry = watch("addressVerification.governmentCountry") || "Nigeria";

  // Initialize Persona when component mounts
  useEffect(() => {
    if (typeof window !== 'undefined' && verificationMethod === 'persona') {
      const initializePersona = () => {
        const client = new window.Persona.Client({
          templateId: 'tmpl_xxxxxxxx', // Replace with your template ID
          environment: 'sandbox', // or 'production'
          referenceId: 'user-123', // Use actual user ID
          onReady: () => {
            setVerificationStatus('pending');
            client.open();
          },
          onComplete: ({ inquiryId, fields }: { inquiryId: string; fields: { document: File } }) => {
            console.log('Verification completed:', inquiryId);
            setValue("addressVerification.verificationId", inquiryId);
            setValue("addressVerification.documentFile", fields.document);
            setVerificationStatus('completed');
          },
          onError: (error: any) => {
            console.error('Verification error:', error);
            setVerificationStatus('failed');
          },
          onCancel: () => {
            console.log('User canceled verification');
            setVerificationStatus('idle');
          }
        });
        setPersonaClient(client);
      };

      // Load Persona script if not already loaded
      if (!window.Persona) {
        const script = document.createElement('script');
        script.src = 'https://withpersona.com/build/web.js';
        script.async = true;
        script.onload = initializePersona;
        document.body.appendChild(script);
      } else {
        initializePersona();
      }
    }

    return () => {
      // Cleanup if needed
      if (personaClient) {
        personaClient.destroy();
      }
    };
  }, [verificationMethod]);

  const startPersonaVerification = () => {
    if (personaClient) {
      personaClient.open();
    }
  };

  const handleFileChange = (file: File) => {
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/bmp', 'application/pdf'];
      if (!allowedTypes.includes(file.type)) {
        alert('Please upload a valid file type (JPG, JPEG, PNG, BMP, or PDF)');
        return;
      }

      // Validate file size (3MB limit)
      if (file.size > 3 * 1024 * 1024) {
        alert('File size should not exceed 3MB');
        return;
      }

      setValue("addressVerification.documentFile", file);
      setVerificationStatus('completed');
      
      // Create preview for images only
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setFilePreview(e.target?.result as string);
        };
        reader.readAsDataURL(file);
      } else {
        setFilePreview(null);
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileChange(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileChange(file);
    }
  };

  const handleChooseFile = () => {
    fileInputRef.current?.click();
  };

  const selectedFile = watch("addressVerification.documentFile");

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-8 text-center">Verify your address</h1>
      
      <div className="space-y-6">
        {/* Verification Method Selection */}
        <div className="flex gap-4 mb-6">
          <button
            type="button"
            onClick={() => setVerificationMethod('persona')}
            className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
              verificationMethod === 'persona'
                ? 'bg-[#0197B2] text-white'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            Automatic Verification
          </button>
          <button
            type="button"
            onClick={() => setVerificationMethod('manual')}
            className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
              verificationMethod === 'manual'
                ? 'bg-[#0197B2] text-white'
                : 'bg-gray-100 text-gray-700'
            }`}
          >
            Manual Upload
          </button>
        </div>

        {/* Document Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Document type
          </label>
          <div className="relative">
            <select
              {...register("addressVerification.documentType")}
              className="w-full p-3 border border-gray-300 rounded-lg appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-[#0197B2] focus:border-transparent"
            >
              <option value="utility_bill">Utility bill</option>
              <option value="bank_statement">Bank statement</option>
              <option value="government_id">Government ID</option>
              <option value="tax_document">Tax document</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Government ID Country Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Country
          </label>
          <div className="relative">
            <select
              {...register("addressVerification.governmentCountry")}
              className="w-full p-3 border border-gray-300 rounded-lg appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-[#0197B2] focus:border-transparent"
              defaultValue="Nigeria"
            >
              <option value="Nigeria">Nigeria</option>
              <option value="Ghana">Ghana</option>
              <option value="Kenya">Kenya</option>
              <option value="South Africa">South Africa</option>
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Verification Content - Changes based on method */}
        {verificationMethod === 'persona' ? (
          <>
            {/* Persona Verification Button */}
            <div className="pt-4">
              {verificationStatus === 'idle' && (
                <button
                  type="button"
                  onClick={startPersonaVerification}
                  className="w-full py-3 bg-[#0197B2] text-white rounded-lg font-medium hover:bg-[#0197B2]/90 transition-colors"
                >
                  Start Address Verification
                </button>
              )}

              {verificationStatus === 'pending' && (
                <div className="w-full py-3 bg-blue-100 text-blue-800 rounded-lg font-medium text-center">
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    <span>Verification in progress...</span>
                  </div>
                </div>
              )}

              {verificationStatus === 'completed' && (
                <div className="w-full py-3 bg-green-100 text-green-800 rounded-lg font-medium text-center">
                  <div className="flex items-center justify-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>Address verified successfully!</span>
                  </div>
                </div>
              )}

              {verificationStatus === 'failed' && (
                <div className="w-full py-3 bg-red-100 text-red-800 rounded-lg font-medium text-center">
                  <div className="flex items-center justify-center space-x-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span>Verification failed. Please try again.</span>
                  </div>
                  <button
                    type="button"
                    onClick={startPersonaVerification}
                    className="mt-2 text-sm text-red-600 underline"
                  >
                    Retry verification
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Manual File Upload */}
            <div>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handleInputChange}
                accept=".pdf,.jpg,.jpeg,.png,.bmp"
              />
              
              <div
                className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors cursor-pointer ${
                  isDragOver
                    ? 'border-[#0197B2] bg-[#0197B2]/5'
                    : selectedFile
                    ? 'border-green-300 bg-green-50'
                    : 'border-gray-300 bg-gray-50 hover:border-gray-400'
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={handleChooseFile}
              >
                {selectedFile ? (
                  <div className="space-y-2">
                    {filePreview ? (
                      <div className="mb-4">
                        <img 
                          src={filePreview} 
                          alt="Document preview" 
                          className="max-h-32 mx-auto rounded-md object-cover"
                        />
                      </div>
                    ) : (
                      <div className="mb-4">
                        <svg className="w-12 h-12 mx-auto text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    )}
                    <p className="text-sm text-green-600 font-medium">
                      {selectedFile.name} uploaded successfully
                    </p>
                    <p className="text-xs text-gray-500">
                      Click to change file
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="mx-auto w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                      <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-600 mb-1">
                        Drag file here to upload
                      </p>
                      <p className="text-sm text-[#0197B2] underline cursor-pointer">
                        or choose file
                      </p>
                    </div>
                  </div>
                )}
              </div>
              
              {(errors?.addressVerification && 'documentFile' in errors.addressVerification) && (
                <p className="mt-1 text-sm text-red-600">
                  {(errors.addressVerification as Record<string, any>).documentFile.message as string}
                </p>
              )}
            </div>
          </>
        )}

        {/* Verification Requirements */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Verification requirements</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li className="flex items-start">
              <svg className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-[#0197B2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Document must show your full name and address</span>
            </li>
            <li className="flex items-start">
              <svg className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-[#0197B2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Document must be recent (within last 3 months)</span>
            </li>
            <li className="flex items-start">
              <svg className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-[#0197B2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Document must be clear and readable</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AddressVerificationStep;