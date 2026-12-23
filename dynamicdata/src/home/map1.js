import { useRef, useEffect } from 'react'

import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css';
const token=process.env.react_app_token

function Map1() {
 const [viewPort,setViewport]=useState({
  latitude:21.00560614047895, 
 longtitude: 105.7545864401143,
zoom:6
 })

  useEffect(() => {
    mapRef.current = new mapboxgl.Map({
      accessToken:token,
      
      container: mapContainerRef.current,
      center: [105.75530952002515,21.005944048471484], // starting position [lng, lat]. Note that lat must be set between -90 and 90
      zoom: 1 // starting zoom
    });

    
    return () => {
      mapRef.current.remove()
    }
  }, [])

  return (
    <div className='map' >
      <div id='map-container' ref={mapContainerRef}/>
    </div>
  )
}

