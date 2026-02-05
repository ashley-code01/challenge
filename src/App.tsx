import { useEffect, useState } from "react";

type Pokemon = {
  name: string;
  sprites?: { front_default?: string };
  stats?: Array<{ base_stat: number; stat: { name: string } }>;
  types?: Array<{ type: { name: string } }>;
  abilities?: Array<{ ability: { name: string } }>;
};

async function fetchPokemon(query: string): Promise<Pokemon> {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`);
  return res.json();
  // ❗ CHALLENGE: No check for res.ok (404 / failed request still parsed)
}

export default function App() {
  const [query, setQuery] = useState("pikachu");
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);

  useEffect(() => {
    async function loadPokemon() {
      try {
        const data = await fetchPokemon(query);
        setPokemon(data);
      } catch {
        // ❗ LEAVE FOR HOMEWORK / IF YOU HAVE TIME
      } finally {
        // ❗ LEAVE FOR HOMEWORK / IF YOU HAVE TIME
      }
    }

    loadPokemon();
  }, [query]);

  // ❗ CHALLENGE: This can crash when pokemon is null - could we use optional chaining
  // to fix this? Could we set a default value incase our data is empty too e.g.

  const imageUrl = pokemon?.sprites?.front_default;
  const firstAbility = pokemon?.abilities[0].ability.name;
  const primaryType = pokemon?.types[0].type.name;

  return (
    <div className="page">
      <div className="header">
        <h1>Pokémon Lookup</h1>
        <p className="sub">Type a Pokémon name and load its profile.</p>
      </div>

      <div className="search">
        <label className="label">Pokémon name</label>
        <input
          className="input"
          value={query}
          onChange={(e) => setQuery(e.target.value.trim().toLowerCase())}
          placeholder="pikachu, ditto, charizard..."
        />
      </div>

      <div className="card">
        <div className="top">
          <div>
            {/* ❗CHALLENGE: How can we handle pokemon potentially being 
            /// null? Optional chaining? */}
            <h2 className="title">{pokemon?.name}</h2>
            <p className="meta">Type: {primaryType}</p>
            <p className="meta">First ability: {firstAbility}</p>
          </div>

          <img className="sprite" src={imageUrl} alt={pokemon?.name} />
        </div>
      </div>
    </div>
  );
}
