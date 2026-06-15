import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

import { getAvgPopCountries } from "../api/api";

const CountryCountBar = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const res = await getAvgPopCountries();

    console.log(res);

    setData(res.continentData);
  }

  return (
    <div>
      <h2>Countries by Continent</h2>

      <BarChart width={900} height={400} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="Continent" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="TotalCountries" />
      </BarChart>
    </div>
  );
};

export default CountryCountBar;