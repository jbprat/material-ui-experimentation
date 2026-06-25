import { Dialog, DialogTitle } from "@mui/material";
import type { Pokemon } from "../Body";

type PokemonDetailsProps = {
  pokemon: Pokemon;
  handlePopupClose: () => void;
};

function PokemonDetail({ pokemon, handlePopupClose }: PokemonDetailsProps) {
  return (
    <Dialog open onClose={() => handlePopupClose()}>
      <DialogTitle>{pokemon.name}</DialogTitle>
    </Dialog>
  );
}

export default PokemonDetail;
