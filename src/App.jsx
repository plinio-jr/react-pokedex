import { useState, useEffect } from "react";
import axios from "axios";
import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import "./App.css";

function App() {
  const [pokemons, setPokemons] = useState({});
  const [find, setFind] = useState("");

  const getPokemons = (id) => {
    axios.get(`https://pokeapi.co/api/v2/pokemon/${id}`).then((response) => {
      const pokemon = response.data;
      setPokemons((prevPokemon) => ({ ...prevPokemon, [id]: pokemon }));
    });
  };

  const arrayPokemons = () =>
    Array(487)
      .fill()
      .map((_, index) => getPokemons(index + 1));

  const findPokemons = Object.values(pokemons).filter(
    (pokemon) =>
      pokemon.name.toLocaleLowerCase().includes(find.toLocaleLowerCase()) ||
      pokemon.id == parseInt(find),
  );

  useEffect(() => {
    arrayPokemons();
  }, []);

  return (
    <>
      <div className="container">
        <h1>Pokedex</h1>

        <div className="find-container">
          <MagnifyingGlassIcon size={40} />
          <input
            className="find"
            type="search"
            placeholder="To search for pokemons"
            value={find}
            onChange={({ target }) => setFind(target.value)}
          />
        </div>

        <ul className="pokemons">
          {findPokemons.map(({ id, name, types }) => (
            <li className={`card ${types[0].type.name}`}>
              <img
                className="card-image"
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`}
                alt={name}
              />
              <h2>
                {id}. {name}
              </h2>
              <p className="type">
                {types.map((item) => item.type.name).join(" || ")}{" "}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
export default App;
