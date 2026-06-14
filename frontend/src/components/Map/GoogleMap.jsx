import React, { useState, useCallback } from 'react';
import { GoogleMap as GoogleMapComponent, LoadScript, Marker, InfoWindow } from '@react-google-maps/api';

const mapContainerStyle = {
  width: '100%',
  height: '500px'
};

const defaultCenter = {
  lat: 40.7128,
  lng: -74.0060
};

const options = {
  disableDefaultUI: false,
  zoomControl: true,
  streetViewControl: true,
  mapTypeControl: true,
  fullscreenControl: true,
};

const GoogleMap = ({ hospitals, userLocation, center, onMarkerClick }) => {
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

  const onLoad = useCallback(() => {
    setMapLoaded(true);
  }, []);

  const onUnmount = useCallback(() => {
    setMapLoaded(false);
  }, []);

  const mapCenter = center || userLocation || defaultCenter;

  // Handle missing API key
  if (!apiKey) {
    return (
      <div className="w-full h-96 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
        <div className="text-center p-6">
          <p className="text-gray-600 dark:text-gray-400 mb-2">⚠️ Map is not available</p>
          <p className="text-sm text-gray-500 dark:text-gray-500">
            Please configure REACT_APP_GOOGLE_MAPS_API_KEY in your .env file
          </p>
        </div>
      </div>
    );
  }

  return (
    <LoadScript googleMapsApiKey={apiKey}>
      <GoogleMapComponent
        mapContainerStyle={mapContainerStyle}
        zoom={12}
        center={mapCenter}
        options={options}
        onLoad={onLoad}
        onUnmount={onUnmount}
      >
        {/* User Location Marker */}
        {mapLoaded && userLocation && (
          <Marker
            position={userLocation}
            icon={{
              url: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png'
            }}
            title="Your Location"
          />
        )}

        {/* Hospital Markers */}
        {mapLoaded && hospitals && hospitals.map((hospital) => (
          <Marker
            key={hospital.id}
            position={{ lat: parseFloat(hospital.latitude), lng: parseFloat(hospital.longitude) }}
            onClick={() => setSelectedHospital(hospital)}
            icon={{
              url: hospital.emergency_available 
                ? 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
                : 'http://maps.google.com/mapfiles/ms/icons/green-dot.png'
            }}
          />
        ))}

        {/* Info Window */}
        {selectedHospital && (
          <InfoWindow
            position={{ lat: parseFloat(selectedHospital.latitude), lng: parseFloat(selectedHospital.longitude) }}
            onCloseClick={() => setSelectedHospital(null)}
          >
            <div className="p-2 max-w-xs">
              <h3 className="font-bold text-lg mb-2">{selectedHospital.name}</h3>
              <p className="text-sm text-gray-600 mb-2">{selectedHospital.address}</p>
              {selectedHospital.phone && (
                <p className="text-sm mb-1">📞 {selectedHospital.phone}</p>
              )}
              {selectedHospital.emergency_available && (
                <p className="text-sm text-red-600 font-semibold mb-2">🚑 Emergency Available</p>
              )}
              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => {
                    window.open(`https://www.google.com/maps/dir/?api=1&destination=${selectedHospital.latitude},${selectedHospital.longitude}`, '_blank');
                  }}
                  className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                >
                  Directions
                </button>
                {onMarkerClick && (
                  <button
                    onClick={() => onMarkerClick(selectedHospital.id)}
                    className="bg-gray-600 text-white px-3 py-1 rounded text-sm hover:bg-gray-700"
                  >
                    Details
                  </button>
                )}
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMapComponent>
    </LoadScript>
  );
};

export default GoogleMap;
