import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export const Single = () => {
  const { type, uid } = useParams();
  const [character, setCharacter] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://www.swapi.tech/api/${type}/${uid}`)
      .then(res => res.json())
      .then(data => setCharacter(data.result.properties))
      .catch(err => console.error(err));
  }, [type, uid]);

  if (!character) return <h2 className="text-center mt-5">Loading...</h2>;

  return (
    <div className="container mt-5">
      <h1 className="mb-4">{character.name}</h1>
      <div className="row">

        {/* Imagen izquierda */}
        <div className="col-md-4">
          <img
            src={`https://raw.githubusercontent.com/breatheco-de/swapi-images/master/public/images/${type}/${uid}.jpg`}
            alt={character.name}
            onError={(e) => e.target.src = "https://via.placeholder.com/300x400?text=No+Image"}
            style={{ width: "100%", borderRadius: "12px" }}
          />
        </div>

        {/* Descripción derecha */}
        <div className="col-md-8">
          <table className="table">
            <tbody>
              {Object.entries(character)
                .filter(([key]) => key !== "url" && key !== "created" && key !== "edited")
                .map(([key, value]) => (
                  <tr key={key}>
                    <td><strong>{key.replace(/_/g, " ").toUpperCase()}</strong></td>
                    <td>{Array.isArray(value) ? value.join(", ") : value}</td>
                  </tr>
                ))}
            </tbody>
          </table>
          <button className="btn btn-outline-warning mt-2" onClick={() => navigate("/")}>
            ← Back to Home
          </button>
        </div>

      </div>
    </div>
  );
};
