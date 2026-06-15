import axios from "axios";
import axiosInstance from "./axiosInstance";


export async function getTotalPopulation() {
    try {
        const res = await axiosInstance.get("/totalpopulation");

        console.log("API Response =", res.data);

        return res.data.totalpopulation;
    } catch (error) {
        console.log("Error =", error);
        return 0;
    }
}
export async function getTotalCountries() {

    const res = await axiosInstance.get('/totolcountries')
    if (res.data.success) {
        return res.data.countryCount
    }
}

export async function getTopTenCountries() {
  const res = await axiosInstance.get("/toptencountries");

  console.log("API RESPONSE =", res.data);

  return res.data;   // ✅ MUST BE res.data
}

export async function getTopTenLeastPopulatedCountries() {
  const res = await axiosInstance.get("/toptenleastcountries");

  console.log("API RESPONSE =", res.data);

  return res.data;
}


export async function getAvgPopCountries() {
  const res = await axiosInstance.get("/avaragepop");

  console.log("API RESPONSE =", res.data);

  return res.data;
}

export async function getContinentTotalPop() {
  const res = await axiosInstance.get("/avaragepop");

  console.log("API RESPONSE =", res.data);

  return res.data;
}

export async function getPopGreaterThan300000() {
  const res = await axiosInstance.get( "/popgraterthan300000");

  console.log("POP DATA =", res.data);

  return res.data;
}

export async function getPopSmallerThan300000() {
  const res = await axiosInstance.get(
    "/popsmallerthan300000"
  );

  return res.data;
}