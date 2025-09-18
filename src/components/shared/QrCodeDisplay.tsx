"use client";

import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    QRCode: any;
  }
}

interface QRCodeDisplayProps {
  data: string;
}

const QRCodeDisplay: React.FC<QRCodeDisplayProps> = ({ data }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const scriptId = 'qrcode-script';
    let script = document.getElementById(scriptId) as HTMLScriptElement;

    const generateQRCode = () => {
      if (window.QRCode && canvasRef.current) {
        window.QRCode.toCanvas(canvasRef.current, data, { 
            width: 256, 
            errorCorrectionLevel: 'H',
            margin: 2,
            color: {
                dark: '#0f172a', // slate-900
                light: '#ffffff'
            }
        }, (error: any) => {
          if (error) console.error("QR Code generation error:", error);
        });
      }
    };

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode/1.5.3/qrcode.min.js';
      script.async = true;
      script.onload = generateQRCode;
      document.body.appendChild(script);
    } else {
      // If script is already there, check if QRCode is available. If not, wait for it to load.
      if (window.QRCode) {
        generateQRCode();
      } else {
        script.addEventListener('load', generateQRCode);
      }
    }

    return () => {
        if(script) {
            script.removeEventListener('load', generateQRCode);
        }
    };
  }, [data]);

  return <canvas ref={canvasRef} className='h-48 w-48 md:h-64 md:w-64' />;
};

export default QRCodeDisplay;
