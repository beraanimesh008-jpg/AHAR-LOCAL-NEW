import React from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';

export const GOOGLE_MAPS_API_KEY: string =
  (import.meta as any).env?.VITE_GOOGLE_MAPS_API_KEY || '';

interface GoogleMapProviderProps {
  children: React.ReactNode;
}

export const GoogleMapProvider: React.FC<GoogleMapProviderProps> = ({ children }) => {
  return (
    <APIProvider apiKey={GOOGLE_MAPS_API_KEY} solutionChannel="GMP_aistudio">
      {children}
    </APIProvider>
  );
};
