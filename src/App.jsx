import { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import facade from "./apiFacade"; // Importér vores nye hjælper
import "./App.css";

function App() {
  // State til at holde styr på, om vi er logget ind
  const [loggedIn, setLoggedIn] = useState(false);
  
  // State til inputfelterne (brugernavn og kodeord)
  const [loginCredentials, setLoginCredentials] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  // Denne funktion kører, når man skriver i felterne
  const onChange = (evt) => {
    setLoginCredentials({ ...loginCredentials, [evt.target.id]: evt.target.value });
  };

  // Denne funktion kører, når man trykker "Login"
  const performLogin = (evt) => {
    evt.preventDefault(); // Stop siden fra at genindlæse
    
    // Brug facaden til at logge ind
    facade.login(loginCredentials.username, loginCredentials.password)
      .then((res) => {
        setLoggedIn(true);
        setError(""); // Fjern gamle fejl
      })
      .catch((err) => {
        // Hvis login fejler (forkert kode)
        if (err.status) {
          err.fullError.then((e) => setError(e.message));
        } else {
          setError("Der opstod en fejl");
        }
      });
  };

  // Denne funktion kører, når man trykker "Logout"
  const logout = () => {
    facade.logout();
    setLoggedIn(false);
  };

  return (
    <div>
      {/* HEADER / MENU */}
      <nav style={{ padding: "15px", borderBottom: "1px solid #ccc", marginBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        
        {/* Venstre side: Links */}
        <div>
          <Link to="/" style={{ marginRight: "15px", fontWeight: "bold", textDecoration: "none", color: "#333" }}>Home</Link>
          <Link to="/trips" style={{ marginRight: "15px", textDecoration: "none", color: "#333" }}>Trips</Link>
          {/* Vis kun Guides hvis man er logget ind (Simpel tjek, vi laver rigtig rolle-tjek senere) */}
          {loggedIn && <Link to="/guides" style={{ textDecoration: "none", color: "#333" }}>Guides</Link>}
        </div>

        {/* Højre side: Login Form */}
        <div className="login-container">
          {!loggedIn ? (
            // VIS DETTE HVIS IKKE LOGGET IND
            <form onSubmit={performLogin} style={{display: "flex", gap: "10px", alignItems: "center"}}>
              <input placeholder="User Name" id="username" onChange={onChange} style={{padding: "5px"}} />
              <input placeholder="Password" type="password" id="password" onChange={onChange} style={{padding: "5px"}} />
              <button type="submit">Login</button>
              {error && <span style={{color: "red", fontSize: "0.8em", marginLeft: "5px"}}>{error}</span>}
            </form>
          ) : (
            // VIS DETTE HVIS LOGGET IND
            <div>
              <span style={{marginRight: "10px"}}>Velkommen, {loginCredentials.username}!</span>
              <button onClick={logout}>Logout</button>
            </div>
          )}
        </div>
      </nav>

      {/* OUTLET - Her vises Trips, Guides osv. */}
      <Outlet context={[loggedIn]} /> 
    </div>
  );
}

export default App;