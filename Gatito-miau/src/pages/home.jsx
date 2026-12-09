import { Link } from "react-router";


const PALABRAS_MICHI = [
  "Dormilon",
  "Travesura",
  "Nube",
  "Bigotes",
  "Chispita",
  "Sombra",
  "Miel",
  " Pelusa",
  "Canela",
  "Duende",
];


const HomePage = ({ cats, filter, setFilter, limit, setLimit, loading, error }) => {
  if (loading) return <h2 className="status-message">Cargando gatitos... 🐾</h2>;
  if (error) return <h2 className="status-message error">Error: {error} 😿</h2>;


  return (
    <main className="home-container">
      <h1>¡Encuentra Gatos unicos! </h1>


      <div className="top-controls">
        <div className="filter">
          <input
            type="text"
            placeholder="Buscar por nombre..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>


        <div className="controls">
          <label>Cantidad a mostrar:</label>
          <select value={limit} onChange={(e) => setLimit(Number(e.target.value))}>
            <option value={5}>5</option>
            <option value={12}>12</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>


      {/* Reemplazamos el coin-card por cat-card */}
      <div className="grid">
        {cats.map((cat, index) => {
          const palabra =
            cat.tags?.[0] ||
            PALABRAS_MICHI[index % PALABRAS_MICHI.length] ||
            cat.id?.slice(0, 4);


          return (
            <div key={cat.id} className="cat-card">
              <img
                src={`https://cataas.com/cat/${cat.id}`}
                alt={`Michi ${palabra}`}
                className="cat-image"
              />
              <div className="cat-header">
                <h3>Michi #{palabra}</h3>
              </div>
              <Link to={`/gato/${cat.id}`} className="btn-kawaii">Ver detalles 🎀</Link>
            </div>
          );
        })}
      </div>
    </main>
  );
};


export default HomePage;
