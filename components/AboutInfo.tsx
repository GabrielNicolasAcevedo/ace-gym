import CountUp from "react-countup";

import { FaUsers, FaBriefcase, FaClock, FaTrophy } from "react-icons/fa";
import { IoIosPricetags } from "react-icons/io";
import { ImUser } from "react-icons/im";
import { FaDumbbell } from "react-icons/fa6";

export const aboutCards = [
  {
    icon: <FaUsers /> ,
    title: "Entrenadores Premiados",
    subtitle:
      "Los mejores profes te acompañan en cada ejercicio, te explican cómo hacerlo bien y te ayudan a lograr tus metas.",
  },
  {
    icon: <IoIosPricetags />,
    title: "Excelentes Precios",
    subtitle:
      "Cuotas accesibles y planes flexibles, sin gastos sorpresa, para que puedas venir a entrenar sin excusas.",
  },
  {
    icon: <FaDumbbell />,
    title: "Equipamiento Moderno",
    subtitle:
      "Máquinas nuevas, cómodas y seguras, junto con todo lo que necesitás para entrenar a tu ritmo y sentirte bien.",
  },
];

export const stats = [
  {
    number: 23,
    icon: <FaBriefcase />,
    text: "planes de entrenamiento",
  },
  {
    number: 879,
    icon: <FaClock />,
    text: "horas de entrenamiento",
  },
  {
    number: 150,
    icon: <ImUser />,
    text: "alumnos activos",
  },
  {
    number: 9,
    icon: <FaTrophy />,
    text: "premios ganados",
  },
];
