import { Link, useLocation } from "react-router-dom";

export function Header({ handleSubmit, handleChange, handleClean, setRefreshKey }) {

  const location = useLocation();
  const isHome = location.pathname === "/";

  const handleAleatoriaClick = () => {
    if (location.pathname === "/aleatoria") {
      setRefreshKey(prev => prev + 1);
    }
  };

  return (
    <header className="flex flex-col justify-center w-full text-center">
      <div className="mb-6">
        <div className="flex flex-col flex-wrap gap-4 justify-center">
          <Link to="/">
            <h1
              onClick={handleClean}
              className="
                text-3xl
                sm:text-4xl
                md:text-6xl
                lg:text-7xl
                xl:text-8xl
                font-black
                bg-linear-to-r from-red-600 to-red-800
                bg-clip-text text-transparent
                tracking-tight
              "
            >
              WHEREFLIX
            </h1>
          </Link>

          <p
            className="
              text-xs
              sm:text-sm
              md:text-base
              text-gray-400
              tracking-widest
              uppercase
            "
          >
            Encuentra dónde ver tus películas favoritas
          </p>
        </div>
      </div>

      <nav className="flex gap-4 md:gap-8 justify-center mb-6">
        <Link
          onClick={handleClean}
          to="/"
          className="
            text-xs
            sm:text-sm
            md:text-base
            text-gray-400
            hover:text-red-600
            transition-colors
            duration-200
            uppercase
            tracking-wide
            font-semibold
            border-b-2
            border-transparent
            hover:border-red-600
            pb-1
          "
        >
          Inicio
        </Link>

        <Link
          to="/popular"
          className="
            text-xs
            sm:text-sm
            md:text-base
            text-gray-400
            hover:text-red-600
            transition-colors
            duration-200
            uppercase
            tracking-wide
            font-semibold
            border-b-2
            border-transparent
            hover:border-red-600
            pb-1
          "
        >
          Las más votadas
        </Link>

        <Link
          to="/category"
          className="
            text-xs
            sm:text-sm
            md:text-base
            text-gray-400
            hover:text-red-600
            transition-colors
            duration-200
            uppercase
            tracking-wide
            font-semibold
            border-b-2
            border-transparent
            hover:border-red-600
            pb-1
          "
        >
          Buscá por categoria
        </Link>

        <Link
          to="/aleatoria"
          onClick={handleAleatoriaClick}
          className="
            text-xs
            sm:text-sm
            md:text-base
            text-gray-400
            hover:text-red-600
            transition-colors
            duration-200
            uppercase
            tracking-wide
            font-semibold
            border-b-2
            border-transparent
            hover:border-red-600
            pb-1
          "
        >
          Te elijo una!
        </Link>
      </nav>

      {isHome && (
        <form
          onSubmit={handleSubmit}
          className="flex flex-wrap justify-center items-center gap-3"
        >
          <input
            onChange={handleChange}
            name="buscador"
            id="buscador"
            className="
              bg-gray-800 text-white
              px-4 sm:px-6
              py-2 sm:py-3
              text-sm sm:text-base
              rounded-full
              border border-gray-700
              focus:border-red-600
              focus:outline-none
              placeholder-gray-500
              flex-1
              min-w-[220px]
              max-w-[400px]
            "
            type="text"
            placeholder="Título de película..."
          />

          <button
            type="submit"
            className="
              px-6 sm:px-8
              py-2 sm:py-3
              text-sm sm:text-base
              bg-red-600
              hover:bg-red-700
              rounded-full
              font-bold
              transition
              cursor-pointer
            "
          >
            🔍 Buscar
          </button>
        </form>
      )}
    </header>
  );
}
