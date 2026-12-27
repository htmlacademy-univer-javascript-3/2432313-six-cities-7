import { useEffect, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import { Offer } from '../../types';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { CITY_LOCATIONS } from '../../city-locations';

const defaultCustomIcon = new L.Icon({
  iconUrl: '/img/pin.svg',
  iconSize: [27, 39],
  iconAnchor: [13, 39],
});

const currentCustomIcon = new L.Icon({
  iconUrl: '/img/pin-active.svg',
  iconSize: [27, 39],
  iconAnchor: [13, 39],
});

type MapProps = {
  offers: Offer[];
  activeOffer?: Offer | null;
  mapClassName?: string;
};

function MarkersLayer({ offers, activeOffer }: { offers: Offer[]; activeOffer?: Offer | null }) {
  const map = useMap();
  const markersRef = useRef<Map<string, L.Marker>>(new globalThis.Map<string, L.Marker>());

  useEffect(() => {
    const markers = markersRef.current;

    markers.forEach((marker, id) => {
      const offer = offers.find((o) => o.id === id);
      const isActive = offer?.id === activeOffer?.id;
      const wasActive = marker.options.icon === currentCustomIcon;
      if (!offer || isActive !== wasActive) {
        marker.remove();
        markers.delete(id);
      }
    });

    offers.forEach((offer) => {
      if (!markers.has(offer.id)) {
        const icon = offer.id === activeOffer?.id ? currentCustomIcon : defaultCustomIcon;
        const marker = L.marker([offer.location.latitude, offer.location.longitude], { icon }).addTo(map);
        markers.set(offer.id, marker);
      }
    });
  }, [offers, activeOffer, map]);

  useEffect(() => {
    const markers = markersRef.current;
    return () => {
      markers.forEach((marker) => marker.remove());
      markers.clear();
    };
  }, []);

  return null;
}

function MapUpdater({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();

  useEffect(() => {
    const currentCenter = map.getCenter();
    const currentZoom = map.getZoom();

    const isSameCenter =
      Math.abs(currentCenter.lat - center[0]) < 1e-3 &&
      Math.abs(currentCenter.lng - center[1]) < 1e-3;

    if (!isSameCenter || currentZoom !== zoom) {
      map.setView(center, zoom);
    }
  }, [center, zoom, map]);

  return null;
}

export default function Map({
  offers,
  activeOffer,
  mapClassName = 'cities__map',
}: MapProps): JSX.Element {
  const cityName = offers[0]?.city.name ?? 'Amsterdam';
  const cityLocation = CITY_LOCATIONS[cityName] ?? CITY_LOCATIONS.Amsterdam;

  const center: [number, number] = useMemo(
    () => [cityLocation.latitude, cityLocation.longitude],
    [cityLocation.latitude, cityLocation.longitude]
  );
  const zoom = cityLocation.zoom;

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      className={`${mapClassName} map`}
      zoomAnimation={false}
      fadeAnimation={false}
      markerZoomAnimation={false}
    >
      <MapUpdater center={center} zoom={zoom} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MarkersLayer offers={offers} activeOffer={activeOffer} />
    </MapContainer>
  );
}
