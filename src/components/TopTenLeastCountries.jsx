import React, { useEffect, useState } from "react";
import { PieChart, Pie, Tooltip, Legend, Cell } from "recharts";
import { getTopTenLeastPopulatedCountries } from "../api/api";
import "./TopTenLeast.css";

const TopTenLeastCouPie = () => {
  const [data, setData] = useState([]);

  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#8884d8",
    "#59da8a",
    "#ff6b6b",
    "#a29bfe"
  ];

  useEffect(() => {

    fetchData();
  }, []);

async function fetchData() {
  const res = await getTopTenLeastPopulatedCountries();

  console.log("API RESPONSE =", res);

  const finalData = res.toptenleastcountries || res;

  setData(finalData);
}
 return (
  
  <div className="chart-container">
      <h2 className="chart-title">Top Ten Least Countries</h2>

    {data.length > 0 ? (
      <PieChart width={400} height={400}>
        <Pie
          data={data}
          dataKey="Population"
          nameKey="Name"
          cx="50%"
          cy="50%"
          outerRadius={150}
          label
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    ) : (
      <p className="loading-text">Loading chart...</p>
    )}
  </div>
);
};

export default TopTenLeastCouPie;