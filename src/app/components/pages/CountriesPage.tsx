import { Link } from "react-router-dom";
import { useGetCountriesQuery } from "../../state/slices/api/countriesApi";
import {ListGroupItem, Container, ListGroup } from "reactstrap"

export const CountriesPage = () => {
    const { data: countries, isLoading, error } = useGetCountriesQuery();

    if (isLoading) return <p>Loading countries…</p>;
    if (error) return <p>Failed to load countries.</p>;

    return (
        <Container>
            <h1>Countries</h1>
            <p>{countries?.length} countries loaded from fox-api</p>
            <ListGroup>
                {countries?.map((country) => (
                    <ListGroupItem key={country.id}>
                        <Link to={`/countries/${country.code}/regions`}>
                            <strong>{country.code}</strong> — {country.name}
                        </Link>
                    </ListGroupItem>
                ))}
            </ListGroup>
        </Container>
    );
};