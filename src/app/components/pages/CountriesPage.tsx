import { Link } from "react-router-dom";
import { useGetCountriesQuery } from "../../state/slices/api/countriesApi";

export const CountriesPage = () => {
    const { data: countries, isLoading, error } = useGetCountriesQuery();

    if (isLoading) return <p>Loading countries…</p>;
    if (error) return <p>Failed to load countries.</p>;

    return (
        <section>
            <h1>Countries</h1>
            <p>{countries?.length} countries loaded from fox-api</p>
            <ul>
                {countries?.map((country) => (
                    <li key={country.id}>
                        <Link to={`/countries/${country.code}/regions`}>
                            <strong>{country.code}</strong> — {country.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
};