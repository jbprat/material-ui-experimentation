import PokemonCard from "./pokemon/PokemonCard";

type Evolution = {
  name: string;
  method: string;
  level: number;
};

export type Pokemon = {
  id: number;
  name: string;
  type: string[];
  location: string[];
  evolution: Evolution[];
};

type BodyProps = {
  data: Pokemon[];
};

function Body({ data }: BodyProps) {
  return (
    <>
      {data.map((pokemon) => (
        <PokemonCard pokemon={pokemon} />
      ))}
    </>
  );
}

export default Body;
