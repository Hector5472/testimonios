import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
} from "@mui/material";


function Testimonio({nombre, pais, cargo, testimonio, imagen, alt}) {
  const [liked, setLiked] = useState(false);

  const toggleLike = () => setLiked(!liked);

  return (
    <Card
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        marginBottom: 3,
        padding: 2,
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <CardMedia
        component="img"
        sx={{ width: 160, borderRadius: "50%" }}
        image={`./assets/${imagen}`}
        alt={alt}
      />
      <CardContent sx={{ flex: "1" }}>
        <Typography variant="h6">{nombre}</Typography>
        <Typography variant="subtitle1" color="text.secondary">
          {cargo} – {pais}
        </Typography>
        <Typography variant="body1" sx={{ marginTop: 1 }}>
          "{testimonio}"
        </Typography>
      </CardContent>
    </Card>
  );
};

export default Testimonio;
