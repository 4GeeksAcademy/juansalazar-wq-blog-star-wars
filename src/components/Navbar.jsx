import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Navbar = () => {
    const { store, dispatch } = useGlobalReducer();

    // Quita un favorito desde la navbar
    const removeFavorite = (uid, type) => {
        dispatch({ type: "REMOVE_FROM_FAVORITES", payload: { uid, type } });
    };

    return (
        <nav className="navbar navbar-dark bg-dark">
            <div className="container">

                {/* Logo */}
                <Link to="/">
                    <span className="navbar-brand mb-0 h1">Star Wars Blog</span>
                </Link>

                {/* Botón de favoritos con dropdown */}
                <div className="dropdown">
                    <button
                        className="btn btn-warning dropdown-toggle"
                        type="button"
                        data-bs-toggle="dropdown"
                    >
                        Favorites
                        <span className="badge bg-dark ms-2">
                            {store.favorites.length}
                        </span>
                    </button>

                    <ul className="dropdown-menu dropdown-menu-end">
                        {store.favorites.length === 0 ? (
                            <li>
                                <span className="dropdown-item text-muted">No favorites yet</span>
                            </li>
                        ) : (
                            store.favorites.map((fav) => (
                                <li key={fav.uid + fav.type} className="dropdown-item d-flex justify-content-between align-items-center">
                                    <span>{fav.name}</span>
                                    <button
                                        className="btn btn-sm btn-danger ms-3"
                                        onClick={() => removeFavorite(fav.uid, fav.type)}
                                    >
                                        <i className="fa-solid fa-trash"></i>
                                    </button>
                                </li>
                            ))
                        )}
                    </ul>
                </div>

            </div>
        </nav>
    );
};
