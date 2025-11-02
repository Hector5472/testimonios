import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

function Testimonio({ nombre, pais, cargo, testimonio, imagen, alt }) {
  const [liked, setLiked] = useState(false);

  const toggleLike = () => setLiked(!liked);

  return (
    <Card
      sx={{
        display: "flex",
        alignItems: "center",
        marginBottom: 3,
        padding: 2,
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <CardMedia
        component="img"
        sx={{ width: 300, borderRadius: "20%", height: 300 }}
        image={imagen}
        alt={alt}
      />

      <CardContent>
        <Typography variant="h6">{nombre}</Typography>
        <Typography variant="subtitle1" color="text.secondary">
          {cargo} – {pais}
        </Typography>
        <Typography variant="body1" sx={{ marginTop: 1 }}>
          "{testimonio}"
        </Typography>

        <IconButton onClick={toggleLike}>
          {liked ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
        </IconButton>
      </CardContent>
    </Card>
  );
}

export default Testimonio;
