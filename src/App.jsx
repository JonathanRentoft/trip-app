import { useState, useEffect } from "react";

function App() {
  // 1. State til at gemme vores ture
  const [trips, setTrips] = useState([]); 

  // 2. useEffect til at hente data når appen starter
  useEffect(() => {
    console.log("App loaded - fetching data...");
    
    fetch("https://tripapi.cphbusinessapps.dk/api/mock/trips")
      .then((response) => response.json()) // Vi omdanner svaret til JSON
      .then((data) => {
        console.log("Data received:", data);
        setTrips(data); // Vi gemmer data i vores state
      })
      .catch((error) => console.error("Error fetching trips:", error));
  }, []); // Den tomme liste [] betyder: "Kør kun dette én gang ved start"

  return (
    <div className="main-container">
      {/* Venstre side: Listen af ture */}
      <div className="trip-list">
        <h2>Alle Ture</h2>
        
        {trips.map((trip) => (
          <div key={trip.id} className="trip-card">
            <h3>{trip.name}</h3>
            <p><strong>Pris:</strong> {trip.price} DKK</p>
            <p><strong>Kategori:</strong> {trip.category}</p>
            <p><strong>Tid:</strong> {trip.starttime} - {trip.endtime}</p>
          </div>
        ))}
        
      </div>

      {/* Højre side: Detaljer (kommer senere) */}
      <div className="trip-details">
        <p>Vælg en tur for at se detaljer...</p>
      </div>
    </div>
  );
}

export default App;