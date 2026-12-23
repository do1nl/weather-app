import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet'
import "leaflet/dist/leaflet.css"
import type { Coords } from '../types'

import L from "leaflet";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";


const defaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

type Props = {
  coords: Coords;
  onMapClick: (lat: number, lon: number) => void
}

function MapClick({onMapClick}: {onMapClick: (lat: number, lon: number) => void}) {
  const map = useMap()

  map.on('click', (e) => { // sets up click event using leaflet
    const {lat, lng} = e.latlng

    map.panTo([lat, lng])

    onMapClick(lat, lng)
  })
  return null
}

export default function Map({ coords, onMapClick }: Props) {
  const {lat, lon} = coords

  return (
    <MapContainer center={[lat,lon]} zoom={5} style={{ width: "1000px", height: "500px", margin: "0 auto"}}>
      <MapClick onMapClick={onMapClick}/>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[lat,lon]} icon={defaultIcon} />
    </MapContainer>
  )
}