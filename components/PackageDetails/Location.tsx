interface LocationProps {
  locationData: {
    latitude: number
    longitude: number
  }
}
const LocationMap = ({
  locationData = { latitude: -8.3405, longitude: 115.092 },
}: LocationProps) => {
  const { latitude, longitude } = locationData
  const mapSrc = `https://www.google.com/maps?q=${latitude},${longitude}&hl=es;z=14&output=embed`

  return (
    <div
      style={{ width: '100%', height: '450px' }}
      className='mb-10 drop-shadow-xl'
    >
      <iframe
        title='Location Map'
        src={mapSrc}
        width='100%'
        height='100%'
        style={{ border: 0 }}
        allowFullScreen
        loading='lazy'
      ></iframe>
    </div>
  )
}

export default LocationMap
