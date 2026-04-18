import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import { useAuth } from "../components/context/AuthContext";
import { hasPermission } from "../utils/hasPermission";
import { Container, Title, Card, CardTitle, CardDescription, CardFooter, Pagination } from "../components/styles/reportsStyles";

export default function ReportsList() {
    const [reports, setReports] = useState([]);
    const [nextUrl, setNextUrl] = useState(null);
    const [previousUrl, setPreviousUrl] = useState(null);

    const { user } = useAuth();

    const fetchReports = (url = "http://localhost:3000/report-events") => {
        fetch(url, {
            credentials: "include"
        })
            .then((res) => res.json())
            .then((data) => {
                setReports(data.results || []);
                setNextUrl(data.nextUrl);
                setPreviousUrl(data.previousUrl);
            })
            .catch((err) => console.error(err));
    };

    useEffect(() => {
        fetchReports();
    }, []);

    const truncateText = (text, limit = 80) => {
        if (!text) return "";
        return text.length > limit
            ? text.substring(0, limit) + " ..."
            : text;
    };

    return (
        <MainLayout>
            <Container>
                <Title>Listagem de Relatórios</Title>

                {reports.length === 0 && (
                    <p>Nenhum relatório encontrado.</p>
                )}

                {reports.map((report) => (
                    <Card key={report.id}>
                        <CardTitle>
                            {report.sequentialIdentifier}
                        </CardTitle>

                        <CardDescription>
                            <strong>Operador:</strong>{" "}
                            {report.user?.name || "Não informado"}
                        </CardDescription>

                        <CardDescription>
                            <strong>Ocorrências:</strong>{" "}
                            {report.occurrences?.length || 0}
                        </CardDescription>

                        <CardDescription>
                            <strong>Alterações:</strong>{" "}
                            {report.changes?.length || 0}
                        </CardDescription>

                        {/* Preview da primeira ocorrência */}
                        {report.occurrences?.[0] && (
                            <CardDescription>
                                <strong>Preview ocorrência:</strong>{" "}
                                {truncateText(
                                    report.occurrences[0]?.description
                                )}
                            </CardDescription>
                        )}

                        {/* Preview da primeira alteração */}
                        {report.changes?.[0] && (
                            <CardDescription>
                                <strong>Preview alteração:</strong>{" "}
                                {truncateText(
                                    report.changes[0]?.description
                                )}
                            </CardDescription>
                        )}

                        <CardFooter>
                            {hasPermission(user, "dailyReports", "read") && (
                                <Link to={`/report-events/${report.id}`}>
                                    Visualizar
                                </Link>
                            )}

                            {hasPermission(user, "dailyReports", "update") && (
                                <Link to={`/report-events/${report.id}`}>
                                    Editar
                                </Link>
                            )}
                        </CardFooter>
                    </Card>
                ))}

                {/* Paginação */}
                <Pagination>
                    {previousUrl && (
                        <button onClick={() => fetchReports(previousUrl)}>
                            Anterior
                        </button>
                    )}

                    {nextUrl && (
                        <button onClick={() => fetchReports(nextUrl)}>
                            Próximo
                        </button>
                    )}
                </Pagination>
            </Container>
        </MainLayout>
    );
}