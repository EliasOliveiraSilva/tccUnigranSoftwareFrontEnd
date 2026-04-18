import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import { useAuth } from "../components/context/AuthContext";
import { hasPermission } from "../utils/hasPermission";
import {
    Container,
    Title,
    Card,
    CardTitle,
    CardDescription,
    CardFooter
} from "../components/styles/dailyReportsStyles";
import { formatDateTimePtBR } from "../utils/formatDateTime";

export default function DailyReportsList() {
    const [reports, setReports] = useState([]);
    const { user } = useAuth();

    useEffect(() => {
        fetch("http://localhost:3000/police-report", {
            credentials: "include"
        })
            .then((res) => res.json())
            .then((data) => setReports(data.results || data))
            .catch((err) => console.error(err));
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
                <Title>Listagem de ocorrências</Title>

                {reports.length === 0 && <p>Nenhuma ocorrência encontrado.</p>}

                {reports.map((report) => (
                    <Card key={report._id}>
                        <CardTitle>
                            {report.protocolNumber || `Ocorrência - ${report.camera?.name || "Sem título"}`}
                            {formatDateTimePtBR(report.createdAt)}
                        </CardTitle>

                        <CardDescription>
                            {truncateText(report.description)}
                        </CardDescription>

                        <CardDescription>
                            <strong>
                                {truncateText(report.vehicle.vehicleLicensePlate)}
                            </strong>
                        </CardDescription>

                        <CardDescription>
                            {truncateText(report.evolutions)}
                        </CardDescription>

                        <CardFooter>
                            {hasPermission(user, "dailyReports", "read") && (
                                <Link to={`/daily-reports/${report._id}`} >
                                    Visualizar
                                </Link>
                            )}

                            {hasPermission(user, "dailyReports", "update") && (
                                <Link to={`/daily-reports/${report._id}`}>
                                    Editar
                                </Link>
                            )}

                            {/* {hasPermission(user, "dailyReports", "delete") && (
                                <Link to={`/daily-reports/${report._id}`}>
                                    Excluir
                                </Link>
                            )} */}
                        </CardFooter>
                    </Card>
                ))}
            </Container>
        </MainLayout>
    );
}