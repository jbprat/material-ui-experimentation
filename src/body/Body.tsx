import { Grid } from "@mui/material";
import { useState } from "react";
import PokemonCard from "./pokemon/PokemonCard";
import PokemonDetail from "./pokemon/PokemonDetail";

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
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | undefined>();
  console.log(selectedPokemon);

  const handleCardClick = (id) => setSelectedPokemon(data.find((pokemon) => pokemon.id === id));
  const handlePopupClose = () => setSelectedPokemon(undefined);

  return (
    <>
      <Grid container spacing={2}>
        {data.map((pokemon) => (
          <Grid size={4}>
            <PokemonCard pokemon={pokemon} onCardClick={handleCardClick} />
          </Grid>
        ))}
      </Grid>
      {selectedPokemon && <PokemonDetail pokemon={selectedPokemon} handlePopupClose={handlePopupClose} />}
    </>
  );
}

export default Body;
