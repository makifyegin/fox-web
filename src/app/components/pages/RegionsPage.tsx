import { useParams } from "react-router-dom";
import { useGetRegionsQuery } from "../../state/slices/api/regionsApi";
import {ListGroup, ListGroupItem, Container } from "reactstrap"

export const RegionsPage = () => {
    const { code } = useParams<{ code: string }>();
    const { data: regions, isLoading, error } = useGetRegionsQuery(code!);

    if (isLoading) return <p>Loading regions…</p>;
    if (error) return <p>Failed to load regions.</p>;

    return (
        <Container>
            <h1>Regions for {code}</h1>
            <p>{regions?.length} regions loaded</p>
            <ListGroup>
                {regions?.map((r) => (  
                    <ListGroupItem key={r.id}>{r.name}</ListGroupItem>
                ))}
            </ListGroup>
        </Container>
    );
};

export default RegionsPage;