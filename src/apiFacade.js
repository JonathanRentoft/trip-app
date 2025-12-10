// src/apiFacade.js

const URL = "/api"; // Vi bruger vores proxy, så vi behøver kun "/api"

function handleHttpErrors(res) {
  if (!res.ok) {
    return Promise.reject({ status: res.status, fullError: res.json() });
  }
  return res.json();
}

function apiFacade() {
  
  /* 1. Login funktion */
  const login = (user, password) => {
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({ username: user, password: password }),
    };
    return fetch(URL + "/auth/login", options)
      .then(handleHttpErrors)
      .then((res) => {
        setToken(res.token); // Gem token når vi logger ind
        return res;
      });
  };

  /* 2. Hent data (secure) */
  const fetchData = (endpoint) => {
    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Authorization": `Bearer ${getToken()}` // Send token med!
      },
    };
    return fetch(URL + endpoint, options).then(handleHttpErrors);
  };

  /* 3. Token håndtering (gemmes i browseren) */
  const setToken = (token) => {
    localStorage.setItem("jwtToken", token);
  };
  const getToken = () => {
    return localStorage.getItem("jwtToken");
  };
  const loggedIn = () => {
    return getToken() != null;
  };
  const logout = () => {
    localStorage.removeItem("jwtToken");
  };

  return {
    makeOptions: (method, addToken, body) => { /* ...kan udvides senere... */ },
    setToken,
    getToken,
    loggedIn,
    login,
    logout,
    fetchData,
  };
}

const facade = apiFacade();
export default facade;