import React from 'react'
import Header from "./components/Header";
import TotalPop from "./components/Totalpop";
import TopTencountries from "./components/TopTenCountries"
import TopTenLeastCoutries from './components/TopTenLeastCountries';
import "./App.css";
import ContinentPopulationBar from "./components/TotolContinentPop";
import getPopGreaterThan300000 from './components/Graterthan3000000';


const App = () => {
  return (
    <div>
      <Header />
      <TotalPop />
      <div className="charts-wrapper">
        <TopTencountries />
        <TopTenLeastCoutries />
      </div>
      <ContinentPopulationBar />
      <getPopGreaterThan300000 />
    </div>
  )
}

export default App
