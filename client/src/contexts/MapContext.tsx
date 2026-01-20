import L from 'leaflet';
import React, { createContext, useContext, useRef, useState, useCallback } from 'react';

import 'leaflet/dist/leaflet.css';
import routePointIcon from '../imgs/route_point.png';

interface Coordinates {
  lat: number;
  lng: number;
}

interface MapContextType {
  showDialog: boolean;
  openMap: (orderId: string, getPointFn: (orderId: string) => Promise<Coordinates | null>) => void;
  closeMap: () => void;
  mapRef: React.MutableRefObject<L.Map | null>;
}

const MapContext = createContext<MapContextType | undefined>(undefined);

export const MapProvider = ({ children }: { children: React.ReactNode }) => {
  const [showDialog, setShowDialog] = useState(false);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastCoordsRef = useRef<string | null>(null);
  const RouteMarkerRef = useRef<L.Icon | null>(null);

  const initMap = useCallback(() => {
    if (mapRef.current) {
      return;
    }

    const mapOptions = {
      center: [17.385044, 78.486671] as L.LatLngTuple,
      zoom: 1,
    };

    const map = L.map('map').setView(mapOptions.center, mapOptions.zoom);

    const layer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    });

    layer.addTo(map);

    const RouteMarker = L.icon({
      iconUrl: routePointIcon,
      iconSize: [8, 8],
      iconAnchor: [4, 8],
      popupAnchor: [0, -8],
    });

    mapRef.current = map;
    RouteMarkerRef.current = RouteMarker;
    markersRef.current = L.layerGroup([]);
  }, []);

  const openMap = useCallback(
    (orderId: string, getPointFn: (orderId: string) => Promise<Coordinates | null>) => {
      setShowDialog(true);
      lastCoordsRef.current = null;
      let isFirstPoint = true;

      setTimeout(() => {
        if (!mapRef.current) {
          initMap();
        }

        if (mapRef.current) {
          mapRef.current.invalidateSize();

          if (markersRef.current) {
            markersRef.current.clearLayers();
            markersRef.current.addTo(mapRef.current);
          }

          if (timerRef.current) {
            clearInterval(timerRef.current);
          }

          timerRef.current = setInterval(async () => {
            const coords = await getPointFn(orderId);
            if (!coords) {
              return;
            }

            const coordsStr = JSON.stringify(coords);
            if (lastCoordsRef.current === coordsStr) {
              return;
            }

            lastCoordsRef.current = coordsStr;

            if (markersRef.current && RouteMarkerRef.current) {
              markersRef.current.addLayer(L.marker([coords.lat, coords.lng], { icon: RouteMarkerRef.current }));
            }

            if (mapRef.current) {
              if (isFirstPoint) {
                mapRef.current.setView([coords.lat, coords.lng], 16);
                isFirstPoint = false;
              } else {
                mapRef.current.panTo(new L.LatLng(coords.lat, coords.lng));
              }
            }

            console.log('new coords: ', coords);
          }, 1000);
        }
      }, 100);
    },
    [initMap],
  );

  const closeMap = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (markersRef.current) {
      markersRef.current.clearLayers();
    }

    lastCoordsRef.current = null;

    setShowDialog(false);
  }, []);

  React.useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  const value = {
    showDialog,
    openMap,
    closeMap,
    mapRef,
  };

  return <MapContext.Provider value={value}>{children}</MapContext.Provider>;
};

export const useMap = () => {
  const context = useContext(MapContext);
  if (context === undefined) {
    throw new Error('useMap must be used within a MapProvider');
  }

  return context;
};
