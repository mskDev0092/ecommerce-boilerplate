import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function MapComponent({ onLocationSelect }) {
  const handleMapClick = (e) => {
    onLocationSelect(e.latlng);
  };

  return (
    <MapContainer
      center={[51.505, -0.09]}
      zoom={13}
      style={{ height: "300px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />
      <Marker position={[51.505, -0.09]} />
      <MapEventsComponent onMapClick={handleMapClick} />
    </MapContainer>
  );
}

function MapEventsComponent({ onMapClick }) {
  useMapEvents({
    click: onMapClick,
  });
  return null;
}
