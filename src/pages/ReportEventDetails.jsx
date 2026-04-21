import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import { useAuth } from "../components/context/AuthContext";
import { hasPermission } from "../utils/hasPermission";
import { Container, Title, Description, Button, ButtonGroup, Select, WarningDescription } from "../components/styles/dailyReportDetailsStyles";

export default function ReportEventDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [report, setReport] = useState(null);
    const [editing, setEditing] = useState(false);

    const [availableChanges, setAvailableChanges] = useState([]);
    const [selectedChange, setSelectedChange] = useState("");

    const [availableOccurrences, setAvailableOccurrences] = useState([]);
    const [selectedOccurrence, setSelectedOccurrence] = useState("");

    const fetchReport = () => {
        fetch(`http://localhost:3000/report-events/${id}`, {
            credentials: "include"
        })
            .then((res) => res.json())
            .then((data) => setReport(data.report))
            .catch((err) => console.error(err));
    };

    const fetchChanges = () => {
        fetch(`http://localhost:3000/daily-events`, {
            credentials: "include"
        })
            .then((res) => res.json())
            .then((data) => setAvailableChanges(data.results || data))
            .catch((err) => console.error(err));
    };

    const fetchOccurrence = () => {
        fetch(`http://localhost:3000/police-report`, {
            credentials: "include"
        })
            .then((res) => res.json())
            .then((data) => setAvailableOccurrences(data.results || data))
            .catch((err) => console.error(err));
    }

    useEffect(() => {
        fetchReport();
        fetchChanges();
        fetchOccurrence()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const handleAddOccurrence = async () => {
        if (!selectedOccurrence) return;

        await fetch(
            `http://localhost:3000/report-events/occurrences/${id}`,
            {
                method: "PATCH",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ occurrences: selectedOccurrence })
            }
        );

        setSelectedOccurrence("");
        fetchReport();
    };

    // // Remove ocorrêcias
    // const handleRemoveOccurrence = async (occurrenceId) => {
    //     await fetch(
    //         `http://localhost:3000/report-events/occurrences/${id}/occurrences/${occurrenceId}`,
    //         {
    //             method: "PATCH",
    //             credentials: "include"
    //         }
    //     );

    //     fetchReport();
    // };

    const handleAddChange = async () => {
        if (!selectedChange) return;

        await fetch(
            `http://localhost:3000/report-events/changes/${id}`,
            {
                method: "PATCH",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ changes: selectedChange })
            }
        );

        setSelectedChange("");
        fetchReport();
    };

    const handleRemoveChange = async (changeId) => {
        await fetch(
            `http://localhost:3000/report-events/changes/${id}/changes/${changeId}`,
            {
                method: "PATCH",
                credentials: "include"
            }
        );

        fetchReport();
    };

    if (!report) return <div>Carregando...</div>;

    // Verifica a autoria do relatório
    const isOwner = user?._id === report.user?._id;
    const canEdit = hasPermission(user, "dailyReports", "update") && isOwner;

    const remainingChanges = availableChanges.filter(
        (c) => !report.changes.some((r) => r._id === c._id)
    );

    const remainingOccurrence = availableOccurrences.filter(
        (o) => !report.occurrences.some((r) => r._id === o._id)
    );

    return (
        <MainLayout>
            <Container>

                <Title>{report.sequentialIdentifier}</Title>

                <Description>
                    <strong>Operador:</strong>{" "}
                    {report.user?.name || "Não informado"}
                </Description>

                {/* =========================
                    OCORRÊNCIAS
                ========================= */}
                <p><strong>Ocorrências:</strong></p>

                {editing ? (canEdit &&
                    <>
                        {remainingOccurrence.length > 0 && (
                            <>
                                <Select
                                    value={selectedOccurrence}
                                    onChange={(e) => setSelectedOccurrence(e.target.value)}
                                >
                                    <option value="">Selecione uma ocorrência para inserção</option>

                                    {availableOccurrences
                                        .filter(
                                            (o) =>
                                                !report.occurrences.some(
                                                    (r) => r._id === o._id
                                                )
                                        )
                                        .map((occ) => (
                                            <option key={occ._id} value={occ._id}>
                                                {occ.description || occ.protocolNumber}
                                            </option>
                                        ))}
                                </Select>

                                <Button
                                    onClick={handleAddOccurrence}
                                    style={{ backgroundColor: "#28A745", marginTop: "10px" }}
                                >
                                    Adicionar ocorrência
                                </Button>
                            </>
                        )}
                        {remainingOccurrence.length === 0 && (
                            <WarningDescription>
                                Todas as ocorrências disponíveis já foram adicionadas.
                            </WarningDescription>
                        )}

                        {report.occurrences?.length > 0 ? (
                            report.occurrences.map((occ) => (
                                <Description key={occ._id}>
                                    • {occ.description || occ.protocolNumber || "Sem descrição"}
                                </Description>
                            ))
                        ) : (
                            <Description>Nenhuma ocorrência vinculada</Description>
                        )}
                    </>
                ) : (
                    report.occurrences?.length ? (
                        report.occurrences.map((occ) => (
                            <Description key={occ._id}>
                                • {occ.description || occ.protocolNumber}
                            </Description>
                        ))
                    ) : (
                        <Description>Nenhuma ocorrência</Description>
                    )
                )}

                {/* =========================
                    ALTERAÇÕES
                ========================= */}
                <p><strong>Alterações:</strong></p>

                {editing ? (canEdit &&
                    <>
                        {remainingChanges.length > 0 && (
                            <>
                                {/* SELECT */}
                                <Select
                                    value={selectedChange}
                                    onChange={(e) => setSelectedChange(e.target.value)}
                                >
                                    <option value="">Selecione uma alteração</option>

                                    {availableChanges
                                        .filter(
                                            (c) =>
                                                !report.changes.some(
                                                    (r) => r._id === c._id
                                                )
                                        )
                                        .map((change) => (
                                            <option
                                                key={change._id}
                                                value={change._id}
                                            >
                                                {change.title || change.description}
                                            </option>
                                        ))}
                                </Select>

                                <Button
                                    onClick={handleAddChange}
                                    style={{
                                        backgroundColor: "#28A745",
                                        marginTop: "10px"
                                    }}
                                >
                                    Adicionar
                                </Button>
                            </>
                        )}

                        {/* FEEDBACK */}
                        {remainingChanges.length === 0 && (
                            <WarningDescription>
                                Todas as alterações disponíveis já foram adicionadas.
                            </WarningDescription>
                        )}

                        {/* LISTA COM REMOÇÃO */}
                        {report.changes?.map((change) => (
                            <div key={change._id}>
                                <Description>
                                    • {change.description || "Sem descrição"}
                                </Description>

                                <Button
                                    style={{ backgroundColor: "#d9534f" }}
                                    onClick={() =>
                                        handleRemoveChange(change._id)
                                    }
                                >
                                    Remover
                                </Button>
                            </div>
                        ))}
                    </>
                ) : (
                    report.changes?.length ? (
                        report.changes.map((change) => (
                            <Description key={change._id}>
                                • {change.description || "Sem descrição"}
                            </Description>
                        ))
                    ) : (
                        <Description>Nenhuma alteração</Description>
                    )
                )}

                {/* =========================
                    AÇÕES
                ========================= */}
                <ButtonGroup>

                    {/* {hasPermission(user, "dailyReports", "update") && ( */}
                    {canEdit && (
                        <>
                            {editing ? (
                                <Button
                                    onClick={() => setEditing(false)}
                                    style={{ backgroundColor: "#28A745" }}
                                >
                                    Concluir edição
                                </Button>
                            ) : (
                                <Button
                                    onClick={() => setEditing(true)}
                                    style={{ backgroundColor: "#f0ad4e" }}
                                >
                                    Editar
                                </Button>
                            )}
                        </>
                    )}

                    <Button
                        onClick={() => navigate("/report-events")}
                        style={{ backgroundColor: "#6C757D" }}
                    >
                        Voltar
                    </Button>

                </ButtonGroup>

            </Container>
        </MainLayout>
    );
}