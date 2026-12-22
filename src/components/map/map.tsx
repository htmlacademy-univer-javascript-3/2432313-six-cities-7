import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Offer } from '../../types';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { CITY_LOCATIONS } from '../../city-locations';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

type IconDefaultWithGetUrl = typeof L.Icon.Default & {
  prototype: { _getIconUrl?: () => string };
};

delete (L.Icon.Default as IconDefaultWithGetUrl).prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

const defaultCustomIcon = new L.Icon({
  iconUrl: 'img/pin.svg',
  iconSize: [27, 39],
  iconAnchor: [13.5, 39],
});

const currentCustomIcon = new L.Icon({
  iconUrl: 'img/pin-active.svg',
  iconSize: [27, 39],
  iconAnchor: [13.5, 39],
});

type MapProps = {
  offers: Offer[];
  activeOffer?: Offer | null;
  mapClassName?: string;
};

function MapUpdater({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [center, zoom, map]);
  return null;
}

export default function Map({ offers, activeOffer, mapClassName = 'cities__map' }: MapProps): JSX.Element {
  const cityName = offers[0]?.city.name ?? 'Amsterdam';
  const cityLocation = CITY_LOCATIONS[cityName] ?? CITY_LOCATIONS.Amsterdam;

  const center: [number, number] = [cityLocation.latitude, cityLocation.longitude];
  const zoom = cityLocation.zoom;

  return (
    <MapContainer center={center} zoom={zoom} className={mapClassName}>
      <MapUpdater center={center} zoom={zoom} />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {offers.map((offer) => (
        <Marker
          key={offer.id}
          position={[offer.location.latitude, offer.location.longitude]}
          icon={offer.id === activeOffer?.id ? currentCustomIcon : defaultCustomIcon}
        >
          <Popup>
            <b>{offer.title}</b>
            <br />
            &euro;{offer.price} / night
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
