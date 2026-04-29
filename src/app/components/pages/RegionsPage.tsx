import { useParams } from "react-router-dom";
import { useGetRegionsQuery } from "../../state/slices/api/regionsApi";

export const RegionsPage = () => {
    const { code } = useParams<{ code: string }>();
    const { data: regions, isLoading, error } = useGetRegionsQuery(code!);

    if (isLoading) return <p>Loading regions…</p>;
    if (error) return <p>Failed to load regions.</p>;

    return (
        <section>
            <h1>Regions for {code}</h1>
            <p>{regions?.length} regions loaded</p>
            <ul>
                {regions?.map((r) => (
                    <li key={r.id}>{r.name}</li>
                ))}
            </ul>
        </section>
    );
};

export default RegionsPage;