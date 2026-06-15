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

import { getPopGreaterThan300000 } from "../api/api";

const PopulationBar = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const res = await getPopGreaterThan300000();

    console.log(res);

    setData(res.popgraterthan300000.slice(0, 10));
  }

  return (
    <div style={{ marginTop: "50px" }}>
      <h2 style={{ textAlign: "center" }}>
        Countries Population &gt; 300000
      </h2>

      <ResponsiveContainer width="100%" height={500}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="Name"
            angle={-45}
            textAnchor="end"
            interval={0}
            height={100}
          />

          <YAxis />

          <Tooltip />

          <Bar dataKey="Population" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PopulationBar;