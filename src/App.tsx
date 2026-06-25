import { Box, Container } from "@mui/material";
import { useState } from "react";
import "./App.css";
import Pokemons from "./assets/pokemons.json";
import Body from "./body/Body";
import Header from "./header/Header";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Container>
      <Box sx={{ flexGrow: 1 }}>
        <Header />
        <Body data={Pokemons} />
      </Box>
    </Container>
  );
}

export default App;
