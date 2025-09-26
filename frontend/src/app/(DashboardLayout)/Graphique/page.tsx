"use client";

import { useEffect, useState } from "react";
import DefectsDashboard from "../components/defects-dashboard/defects-dashboard";
import { getDefauts } from "@/src/app/api/defaut/Defaut"; // adapte ton import selon ton projet

export default function Page() {
  const [defauts, setDefauts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getDefauts();
        setDefauts(res.data);
      } catch (error) {
        console.error("Erreur lors du fetch des défauts :", error.message);
      }
    };
    fetchData();
  }, []);

  return <DefectsDashboard defauts={defauts} />;
}
