import { useState, useEffect } from "react";
import facade from "./apiFacade"; // HUSK DENNE!
import './App.css';

function Trips() {
  const [trips, setTrips] = useState([]);
  const [error, setError] = useState(""); 
  const [categoryFilter, setCategoryFilter] = useState("");
  const [selectedTrip, setSelectedTrip] = useState(null);

  useEffect(() => {
    setError("");
    // Hent den "lette" liste (kræver ikke login)
    fetch("/api/trips") // Husk vi bruger proxy
      .then((res) => {
        if (!res.ok) throw new Error(`Status ${res.status}`);
        return res.json();
      })
      .then((data) => setTrips(data))
      .catch((err) => setError("Kunne ikke hente liste: " + err.message));
  }, []);

  // NY FUNKTION: Henter detaljer (kræver login)
  const getTripDetails = (id) => {
    if (!facade.loggedIn()) {
      setError("Du skal logge ind øverst til højre for at se detaljer!");
      return;
    }

    // facade.fetchData sørger for at sende Token med!
    facade.fetchData(`/trips/${id}`)
      .then((data) => {
        setSelectedTrip(data);
        setError("");
      })
      .catch((err) => {
        setError("Fejl: Kunne ikke hente detaljer. Er du logget ind?");
        console.error(err);
      });
  };

  const filteredTrips = trips.filter((trip) => {
    if (categoryFilter === "") return true; 
    return trip.category === categoryFilter; 
  });

  const categories = [...new Set(trips.map(trip => trip.category))];

  return (
    <div className="main-container">
      <div className="trip-list">
        <h2>Alle Ture</h2>
        
        {error && <p style={{color: "red", fontWeight: "bold"}}>{error}</p>}

        <div style={{ marginBottom: "10px" }}>
          <label>Filtrer efter kategori: </label>
          <select onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="">Vis alle</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {filteredTrips.map((trip) => (
          <div 
            key={trip.id} 
            className="trip-card" 
            // HER ER ÆNDRINGEN: Vi kalder getTripDetails med ID'et
            onClick={() => getTripDetails(trip.id)} 
            style={{ 
              cursor: "pointer", 
              backgroundColor: selectedTrip?.id === trip.id ? "#e0f7fa" : "#f9f9f9",
              border: selectedTrip?.id === trip.id ? "1px solid #007bff" : "1px solid #ddd"
            }}
          >
            <h3>{trip.name}</h3>
            <p><strong>Pris:</strong> {trip.price} DKK</p>
            <p><strong>Kategori:</strong> {trip.category}</p>
          </div>
        ))}
      </div>

      <div className="trip-details">
        {selectedTrip == null ? (
          <p>Log ind og vælg en tur for at se detaljer...</p>
        ) : (
          <div>
            <h2>{selectedTrip.name}</h2>
            <p><strong>ID:</strong> {selectedTrip.id}</p>
            <p><strong>Pris:</strong> {selectedTrip.price} DKK</p>
            <p><strong>Guide:</strong> {selectedTrip.guide?.firstname}</p>

            <hr />
            
            <h3>Pakkeliste</h3>
            
            {/* Nu burde denne virke, fordi selectedTrip er hentet med packingItems! */}
            {selectedTrip.packingItems && selectedTrip.packingItems.length > 0 ? (
              <>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr style={{ textAlign: "left", backgroundColor: "#eee" }}>
                      <th style={{padding: "5px"}}>Ting</th>
                      <th style={{padding: "5px"}}>Vægt (g)</th>
                      <th style={{padding: "5px"}}>Antal</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedTrip.packingItems.map((item, index) => (
                      <tr key={index} style={{ borderBottom: "1px solid #ccc" }}>
                        <td style={{padding: "5px"}}>{item.name}</td>
                        <td style={{padding: "5px"}}>{item.weightInGrams}</td>
                        <td style={{padding: "5px"}}>{item.quantity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div style={{ marginTop: "20px", padding: "10px", background: "#eee" }}>
                  <h4>Totaler:</h4>
                  <p>
                    <strong>Samlet vægt: </strong> 
                    {selectedTrip.packingItems.reduce((sum, item) => sum + (item.weightInGrams * item.quantity), 0)} gram
                  </p>
                </div>
              </>
            ) : (
              <p>Ingen pakkeliste fundet (eller turen har ingen ting).</p>
            )}

            <button 
              onClick={() => setSelectedTrip(null)}
              style={{ marginTop: "20px" }}
            >
              Luk detaljer
            </button>
          </div>
        )}
      </div>
    </div>
  );  
}

export default Trips;