import { useState, useEffect } from "react";
import facade from "./apiFacade"; // Vi skal bruge facaden til at hente data sikkert

function Guides() {
  const [guides, setGuides] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    // 1. Vi nulstiller fejl
    setError("");

    // 2. Vi bruger facaden til at hente data. 
    //    Den sætter automatisk "Bearer Token" på, hvis vi er logget ind.
    facade.fetchData("/guides") // Kalder /api/guides
      .then((data) => {
        setGuides(data);
      })
      .catch((err) => {
        if (err.status) {
          // Vi prøver at læse fejlen fra serveren
          err.fullError.then((e) => {
            console.log("Server fejl:", e); // Tjek konsollen for at se den rigtige fejl!
            
            // Her er fixet: Vi tjekker om beskeden hedder .message ELLER .msg ELLER bare bruger en standardtekst
            const errorMessage = e.message || e.msg || e.error || "Ingen adgang/Rettigheder mangler";
            setError("Fejl: " + errorMessage);
          });
        } else {
          setError("Netværksfejl eller serveren er nede.");
        }
      });
  }, []); // Tomt array = kør kun ved start

  return (
    <div className="main-container" style={{display: "block"}}> 
      {/* display: block fordi vi ikke skal have 2 kolonner her, bare en liste */}
      
      <h2>Guide Administration</h2>
      <p>Her kan administratorer se alle guider.</p>

      {/* Vis fejlbesked hvis den findes (f.eks. "Forbidden") */}
      {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}

      {/* Vis tabel hvis vi har data */}
      {guides.length > 0 && (
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "20px" }}>
          <thead>
            <tr style={{ backgroundColor: "#007bff", color: "white", textAlign: "left" }}>
              <th style={{ padding: "10px" }}>ID</th>
              <th style={{ padding: "10px" }}>Navn</th>
              <th style={{ padding: "10px" }}>Email</th>
              <th style={{ padding: "10px" }}>Tlf</th>
              <th style={{ padding: "10px" }}>Erfaring (år)</th>
            </tr>
          </thead>
          <tbody>
            {guides.map((guide) => (
              <tr key={guide.id} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ padding: "10px" }}>{guide.id}</td>
                <td style={{ padding: "10px" }}>{guide.firstname} {guide.lastname}</td>
                <td style={{ padding: "10px" }}>{guide.email}</td>
                <td style={{ padding: "10px" }}>{guide.phone}</td>
                <td style={{ padding: "10px" }}>{guide.yearsOfExperience}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Guides;