import { FaFacebook, FaTwitter, FaYoutube } from "react-icons/fa"

export const classes = [
    {
        name: "musculación",
        img: "/assets/img/classes/bodybuilding.jpg",
        description:
            "Ganás fuerza y masa muscular con rutinas personalizadas y seguimiento constante en sala.",
    },
    {
        name: "cardio",
        img: "/assets/img/classes/cardio.jpg",
        description:
            "Mejorá tu resistencia, quemá calorías y llenate de energía con sesiones dinámicas.",
    },
    {
        name: "crossfit",
        img: "/assets/img/classes/crossfit.jpg",
        description:
            "Entrenamiento funcional de alta intensidad en grupo para superar tus límites cada día.",
    },
    {
        name: "fitness",
        img: "/assets/img/classes/fitness.jpg",
        description:
            "Clases variadas para tonificar, ganar movilidad y mantenerte activo a tu propio ritmo.",
    },
];


export const trainerData = [
  {
    image: "/assets/img/trainers/david.jpg",
    name: "David Williams",
    role: "Profe de Musculación",
    description:
      "Especialista en fuerza e hipertrofia. Te guía en la técnica de cada ejercicio para que progreses seguro y sin lesiones.",
    social: [
      { icon: FaFacebook, href: "http://facebook.com" },
      { icon: FaTwitter, href: "http://x.com" },
      { icon: FaYoutube, href: "http://youtube.com" },
    ],
  },
  {
    image: "/assets/img/trainers/rosy.jpg",
    name: "Rosy Rivera",
    role: "Profe de Cardio y Funcional",
    description:
      "Clases dinámicas y llenas de energía para mejorar tu resistencia, quemar calorías y mantenerte activo todos los días.",
    social: [
      { icon: FaFacebook, href: "http://facebook.com" },
      { icon: FaTwitter, href: "http://x.com" },
      { icon: FaYoutube, href: "http://youtube.com" },
    ],
  },
  {
    image: "/assets/img/trainers/matt.jpg",
    name: "Matt Damon",
    role: "Entrenador de Boxeo",
    description:
      "Te enseña técnica de golpeo, coordinación y defensa en entrenamientos intensos ideales para descargar energía.",
    social: [
      { icon: FaFacebook, href: "http://facebook.com" },
      { icon: FaTwitter, href: "http://x.com" },
      { icon: FaYoutube, href: "http://youtube.com" },
    ],
  },
  {
    image: "/assets/img/trainers/sofia.jpg",
    name: "Sabina Trespalacios",
    role: "Coach de CrossFit",
    description:
      "Enfocada en potencia, movilidad y trabajo en equipo para que superes tus límites en cada clase.",
    social: [
      { icon: FaFacebook, href: "http://facebook.com" },
      { icon: FaTwitter, href: "http://x.com" },
      { icon: FaYoutube, href: "http://youtube.com" },
    ],
  },
];
