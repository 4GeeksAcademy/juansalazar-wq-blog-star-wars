import { useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Home = () => {
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    if (store.people.length > 0) return;

    fetch("https://www.swapi.tech/api/people?page=1&limit=10")
      .then(res => res.json())
      .then(data => dispatch({ type: "SET_PEOPLE", payload: data.results }))
      .catch(err => console.error("Error cargando personajes:", err));

    fetch("https://www.swapi.tech/api/planets?page=1&limit=10")
      .then(res => res.json())
      .then(data => dispatch({ type: "SET_PLANETS", payload: data.results }))
      .catch(err => console.error("Error cargando planetas:", err));

    fetch("https://www.swapi.tech/api/vehicles?page=1&limit=10")
      .then(res => res.json())
      .then(data => dispatch({ type: "SET_VEHICLES", payload: data.results }))
      .catch(err => console.error("Error cargando vehículos:", err));
  }, []);

  const isFavorite = (uid, type) => {
    return store.favorites.some(fav => fav.uid === uid && fav.type === type);
  };

  const handleFavorite = (item, type) => {
    if (isFavorite(item.uid, type)) {
      dispatch({ type: "REMOVE_FROM_FAVORITES", payload: { uid: item.uid, type } });
    } else {
      dispatch({ type: "ADD_TO_FAVORITES", payload: { uid: item.uid, name: item.name, type } });
    }
  };

  return (
    <div className="container mt-4">

      {/* ---- PERSONAJES ---- */}
      <h2 className="text-white mb-3">Characters</h2>
      <div className="d-flex overflow-auto gap-3 mb-5">
        {store.people.map((person) => (
          <div key={person.uid} className="card bg-dark text-white" style={{ minWidth: "200px" }}>
            <img
              src={`https://raw.githubusercontent.com/breatheco-de/swapi-images/master/public/images/people/${person.uid}.jpg`}
              className="card-img-top"
              alt={person.name}
              onError={(e) => e.target.src = "https://via.placeholder.com/200x300?text=No+Image"}
              style={{ height: "250px", objectFit: "cover" }}
            />
            <div className="card-body">
              <h5 className="card-title">{person.name}</h5>
              <div className="d-flex justify-content-between">
                <Link to={`/single/people/${person.uid}`} className="btn btn-outline-warning btn-sm">
                  Learn more
                </Link>
                <button
                  className={`btn btn-sm ${isFavorite(person.uid, "people") ? "btn-warning" : "btn-outline-light"}`}
                  onClick={() => handleFavorite(person, "people")}
                >
                  <i className="fa-solid fa-heart"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ---- PLANETAS ---- */}
      <h2 className="text-white mb-3">Planets</h2>
      <div className="d-flex overflow-auto gap-3 mb-5">
        {store.planets.map((planet) => (
          <div key={planet.uid} className="card bg-dark text-white" style={{ minWidth: "200px" }}>
            <img
              src={`https://raw.githubusercontent.com/breatheco-de/swapi-images/master/public/images/planets/${planet.uid}.jpg`}
              className="card-img-top"
              alt={planet.name}
              onError={(e) => e.target.src = "https://via.placeholder.com/200x300?text=No+Image"}
              style={{ height: "250px", objectFit: "cover" }}
            />
            <div className="card-body">
              <h5 className="card-title">{planet.name}</h5>
              <div className="d-flex justify-content-between">
                <Link to={`/single/planets/${planet.uid}`} className="btn btn-outline-warning btn-sm">
                  Learn more
                </Link>
                <button
                  className={`btn btn-sm ${isFavorite(planet.uid, "planets") ? "btn-warning" : "btn-outline-light"}`}
                  onClick={() => handleFavorite(planet, "planets")}
                >
                  <i className="fa-solid fa-heart"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ---- VEHÍCULOS ---- */}
      <h2 className="text-white mb-3">Vehicles</h2>
      <div className="d-flex overflow-auto gap-3 mb-5">
        {store.vehicles.map((vehicle) => (
          <div key={vehicle.uid} className="card bg-dark text-white" style={{ minWidth: "200px" }}>
            <img
              src={`https://raw.githubusercontent.com/breatheco-de/swapi-images/master/public/images/vehicles/${vehicle.uid}.jpg`}
              className="card-img-top"
              alt={vehicle.name}
              onError={(e) => e.target.src = "https://via.placeholder.com/200x300?text=No+Image"}
              style={{ height: "250px", objectFit: "cover" }}
            />
            <div className="card-body">
              <h5 className="card-title">{vehicle.name}</h5>
              <div className="d-flex justify-content-between">
                <Link to={`/single/vehicles/${vehicle.uid}`} className="btn btn-outline-warning btn-sm">
                  Learn more
                </Link>
                <button
                  className={`btn btn-sm ${isFavorite(vehicle.uid, "vehicles") ? "btn-warning" : "btn-outline-light"}`}
                  onClick={() => handleFavorite(vehicle, "vehicles")}
                >
                  <i className="fa-solid fa-heart"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
