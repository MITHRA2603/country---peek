import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import CountryCard from "../components/CountryCard";
import FilterBar from "../components/FilterBar";

function Home() {
  const [query, setQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [region, setRegion] = useState("All");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    if (!query.trim()) {
      setCountries([]);
      return;
    }

    async function fetchCountries() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch(
          `https://restcountries.com/v3.1/name/${query}`
        );

        if (!res.ok) {
          throw new Error("Countries not found");
        }

        const data = await res.json();
        setCountries(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCountries();
  }, [query]);

  const displayed = [...countries]
    .filter(
      (country) =>
        region === "All" || country.region === region
    )
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.common.localeCompare(
          b.name.common
        );
      }

      if (sortBy === "population") {
        return b.population - a.population;
      }

      return 0;
    });

  return (
    <div className="home">
      <SearchBar query={query} setQuery={setQuery} />

      <FilterBar
        region={region}
        onRegionChange={setRegion}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && countries.length === 0 && (
        <p>Search for a country</p>
      )}

      <div className="cards-grid">
        {displayed.map((country) => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;