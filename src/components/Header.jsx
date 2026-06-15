import React, { useEffect, useState } from "react";
import "./Header.css";
import { getTotalPopulation,  } from "../api/api";

const Header = () => {
  const [totalPop, setTotalPop] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

 async function fetchData() {
    const data = await getTotalPopulation();

    console.log("Received in Header =", data);

    setTotalPop(data);
}
  console.log("Current State =", totalPop);

  return (
    <section className="header">
      <div className="header-left">
        <span className="badge">🌍 </span>

        <h1>
          World Dashboard
          <br />
          Global Insights 
        </h1>

        <p>
          Explore countries, cities, populations, languages, and economic
          indicators through a powerful and interactive dashboard 
        </p>
      </div>

      <div className="header-right">
        <div className="card">
          <h3>195+</h3>
          <p>Countries</p>
        </div>

        <div className="card">
          <h3>8000+</h3>
          <p>Cities</p>
        </div>

        <div className="card">
          <h3>{String(totalPop)}</h3>
          <p>Total Population</p>
        </div>

        <div className="card">
          <h3>250+</h3>
          <p>Languages</p>
        </div>
      </div>
    </section>
  );
};

export default Header;