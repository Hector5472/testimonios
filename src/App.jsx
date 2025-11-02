import React from "react";
import Testimonio from "./Testimonio";
import Typography from "@mui/material/Typography";
import List from '@mui/material/List'
import ListItem from "@mui/material/ListItem";


  // Array de testimonios
  const testimonios = [
    {
      id: 1,
      nombre: "María González",
      pais: "España",
      cargo: "Desarrolladora Frontend",
      testimonio:
        "React me ha permitido crear interfaces modernas y reutilizables. Es una herramienta imprescindible en mi trabajo.",
      imagen: "persona1.jpg",
      alt: "Img de María González, Desarroladora Frontend",
    },
    {
      id: 2,
      nombre: "Carlos Pérez",
      pais: "México",
      cargo: "Ingeniero de Software",
      testimonio:
        "La modularidad de React facilita mantener proyectos grandes sin perder claridad en el código.",
      imagen: "persona2.jpg",
      alt: "Img de Carlos Pérez, ingeniero de software",
    },
    {
      id: 3,
      nombre: "Laura Torres",
      pais: "Argentina",
      cargo: "Diseñadora UX/UI",
      testimonio:
        "Me encanta cómo React combina el diseño y la lógica. Me ha ayudado a mejorar la experiencia de usuario en mis proyectos.",
      imagen: "persona3.jpg",
      alt: "Img de Laura Torres, diseñadora UX/UI",
    },
    {
      id: 4,
      nombre: "Andrés López",
      pais: "Chile",
      cargo: "Programador Full Stack",
      testimonio:
        "El ecosistema de React y su comunidad son excelentes. Aprenderlo cambió mi forma de desarrollar aplicaciones web.",
      imagen: "persona4.jpg",
      alt: "Img de Andrés López, programador full stack",
    },
  ];

  export default function App() {
return (
    <>
    <Typography variant="h1">Testimonios sobre React</Typography>
     <List>
          {testimonios.map((t) => (
            <ListItem key={t.id}>
              <>
                <Testimonio
                  nombre={t.nombre}
                  pais={t.pais}
                  cargo={t.cargo}
                  testimonio={t.testimonio}
                  imagen={t.imagen}
                  alt={t.alt} />
              </>
            </ListItem>))}
        </List>
    </>
  );

  }
  
