import { List, ListItem, ListItemIcon, SpeedDialIcon, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import type { Pokemon } from "../Body";

type PokemonCardProps = {
  pokemon: Pokemon;
  onCardClick: (id: number) => void;
};

const PokemonCard = ({ pokemon, onCardClick, handlePopupClose }: PokemonCardProps) => (
  <Card variant="outlined" onClick={() => onCardClick(pokemon.id)}>
    <CardContent>
      <Typography gutterBottom sx={{ color: "text.secondary", fontSize: 14 }}>
        {pokemon.name}
      </Typography>
      <Typography variant="body2" component="div">
        {pokemon.type}
      </Typography>
      <List>
        {pokemon.location.map((loc) => (
          <ListItem>
            <ListItemIcon>
              <SpeedDialIcon />
            </ListItemIcon>
            {loc}
          </ListItem>
        ))}
      </List>
    </CardContent>
  </Card>
);

export default PokemonCard;
