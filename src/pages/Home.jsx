import { useEffect, useState } from "react";
import CountryCard from "../components/CountryCard";
import FilterBar from "../components/FilterBar";

const Home = () => {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");

  const [region, setRegion] = useState("");
  const [sortOption, setSortOption] = useState("");

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all")
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);

  // Derived State
  const filteredCountries = countries
    .filter((country) => {
      const matchesSearch = country.name.common
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesRegion = region
        ? country.region === region
        : true;

      return matchesSearch && matchesRegion;
    })
    .sort((a, b) => {
      if (sortOption === "name") {
        return a.name.common.localeCompare(
          b.name.common
        );
      }

      if (sortOption === "population") {
        return b.population - a.population;
      }

      return 0;
    });

  return (
    <div>
      <input
        type="text"
        placeholder="Search countries"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <FilterBar
        region={region}
        setRegion={setRegion}
        sortOption={sortOption}
        setSortOption={setSortOption}
      />

      <div className="countries-grid">
        {filteredCountries.map((country) => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;