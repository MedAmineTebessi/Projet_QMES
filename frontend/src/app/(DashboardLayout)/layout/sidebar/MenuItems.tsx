import {
  IconAperture,
  IconCopy,
  IconLayoutDashboard,
  IconLogin,
  IconMoodHappy,
  IconTypography,
  IconUserPlus,
} from "@tabler/icons-react";

import { uniqueId } from "lodash";

const Menuitems = [
  {
    navlabel: true,
    subheader: "Base de données",
  },

  {
    id: uniqueId(),
    title: "Agent Qualité",
    icon: IconLayoutDashboard,
    href: "/AgentQualite",
  },



  {
    id: uniqueId(),
    title: "Chefs D'équipes",
    icon: IconLayoutDashboard,
    href: "/ChefEquipe",
  },

  {
    id: uniqueId(),
    title: "Chefs De Ligne",
    icon: IconLayoutDashboard,
    href: "/ChefDeLigne",
  },

  {
    id: uniqueId(),
    title: "Les opérateurs",
    icon: IconLayoutDashboard,
    href: "/Operateur",
  },

  {
    navlabel: true,
    subheader: "Input / Output",
  },
    {
    id: uniqueId(),
    title: "Les défauts",
    icon: IconLayoutDashboard,
    href: "/Defauts",
  },
  {
    id: uniqueId(),
    title: "Graphique / Filtres",
    icon: IconLayoutDashboard,
    href: "/Graphique",
  },

];

export default Menuitems;
