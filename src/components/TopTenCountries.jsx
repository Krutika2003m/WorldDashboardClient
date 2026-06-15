import React, { useEffect, useState } from "react";
import { PieChart, Pie, Tooltip, Legend, Cell } from "recharts";
import { getTopTenCountries } from "../api/api";

const TopTenCountriesPie = () => {
  const [data, setData] = useState([]);

  // 🎨 ADD COLORS HERE (INSIDE COMPONENT)
  const COLORS = [
    "#0088FE",
    "#00C49F",
    "#FFBB28",
    "#FF8042",
    "#8884d8",
    "#cb4dda",
    "#ff6b6b",
    "#a29bfe"
  ];

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const res = await getTopTenCountries();

    console.log("FRONTEND DATA =", res);

    setData(res.toptenCountries);
  }

  return (
    <div>
        <h2> Top Ten Countries </h2>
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
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      ) : (
        <p>Loading chart...</p>
      )}
    </div>
  );
};

export default TopTenCountriesPie;