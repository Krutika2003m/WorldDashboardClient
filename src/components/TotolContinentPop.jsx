import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import { getContinentTotalPop } from "../api/api";

const ContinentPopulationBar = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const res = await getContinentTotalPop();

    console.log("BAR DATA =", res);

    setData(res.continenttotalpop);
  }

  return (
    <div style={{ marginTop: "50px" }}>
      <h2 style={{ textAlign: "center" }}>
        Population by Continent
      </h2>

      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="Continent" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="TotalPopulation" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ContinentPopulationBar;