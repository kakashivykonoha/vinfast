
import 'mapbox-gl/dist/mapbox-gl.css';
import { useRef, useEffect,useState } from 'react'
import { SearchBox } from '@mapbox/search-js-react';
import mapboxgl from 'mapbox-gl'
const tokenmap=process.env.REACT_APP_mapboxtoken

function Map() {
  const [airportIndex, setAirportIndex] = useState(null)
  const [inputValue, setInputValue] = useState("");
  const mapRef = useRef()
  const mapContainerRef = useRef() 

  useEffect(() => {
    mapRef.current = new mapboxgl.Map({
      accessToken:tokenmap,
      container: 'map',
      style: "mapbox://styles/mapbox/standard",
      center: [105.75530952002515,21.005944048471484], // starting position [lng, lat]. Note that lat must be set between -90 and 90
      zoom: 20 // starting zoom
    });
new mapboxgl.Marker({color:'yellow',rotation:45})
.setLngLat([105.7553,21.0055])
.addTo(mapRef.current)

  }, [])

  return (
    
    <div className='map' >
        <div>
    <SearchBox
      accessToken={`${tokenmap}`}
      options={{
        language: 'vn',
        country: 'VN'
      }}
      onChange={(d) => {
              setInputValue(d)}}

    />
    </div>
      <div id='map-container' ref={mapContainerRef}/>

    </div>
  )
}

