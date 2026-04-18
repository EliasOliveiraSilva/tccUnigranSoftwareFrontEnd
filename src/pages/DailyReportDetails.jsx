import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import { useAuth } from "../components/context/AuthContext";
import { hasPermission } from "../utils/hasPermission";
import { Container, Title, Description, Button, ButtonGroup, TextArea, Input, Select } from "../components/styles/dailyReportDetailsStyles";
import { formatDateTimePtBR } from "../utils/formatDateTime";

export default function DailyReportDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [report, setReport] = useState(null);
    const [editing, setEditing] = useState(false);
    // const [description, setDescription] = useState("");
    const [evolutions, setEvolutions] = useState("");
    const [status, setStatus] = useState("");
    const [linkedProtocol, setLinkedProtocol] = useState("");

    const statusLabels = {
        active: "Ativa",
        inProgress: "Em andamento",
        resolved: "Concluído"
    };

    useEffect(() => {
        fetch(`http://localhost:3000/police-report/${id}`, {
            credentials: "include"
        })
            .then((res) => res.json())
            .then((data) => {
                setReport(data);
                setEvolutions(data.evolutions || "");
                setStatus(data.status || "");
                setLinkedProtocol(data.linkedProtocol || "");
            })
            .catch((err) => console.error(err));
    }, [id]);

    const handleUpdate = async () => {
        try {
            const response = await fetch(
                `http://localhost:3000/police-report/${id}`,
                {
                    method: "PATCH",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ evolutions, status, linkedProtocol })
                }
            );

            if (!response.ok) {
                throw new Error("Erro ao atualizar");
            }

            alert("Relatório atualizado com sucesso!");
            setEditing(false);
            setReport((prev) => ({
                ...prev,
                evolutions,
                status,
                linkedProtocol
            }));

            navigate('/dashboard', { replace: true } /*evita que o usuário retorne à página de cadastro ao clicar no botão “voltar” do navegador*/)

        } catch (error) {
            console.error(error);
            alert("Erro ao atualizar relatório");
        }
    };

    // const handleDelete = async () => {
    //     if (!window.confirm("Deseja realmente excluir este relatório?")) {
    //         return;
    //     }

    //     try {
    //         const response = await fetch(
    //             `http://localhost:3000/police-report/${id}`,
    //             {
    //                 method: "DELETE",
    //                 credentials: "include"
    //             }
    //         );

    //         if (!response.ok) {
    //             throw new Error("Erro ao excluir");
    //         }

    //         alert("Relatório excluído com sucesso!");
    //         navigate("/daily-reports");
    //     } catch (error) {
    //         console.error(error);
    //         alert("Erro ao excluir relatório");
    //     }
    // };

    if (!report) return <div>Carregando...</div>;

    return (
        <MainLayout>
            <Container>
                <Title>
                    {report.protocolNumber || `Ocorrência - ${report.camera?.name}`}{formatDateTimePtBR(report.createdAt)}
                </Title>

                {/* Descrição */}
                <p><strong>Descrição:</strong></p>
                <Description>{report.description}</Description>

                {/* Evoluções */}
                {editing ? (
                    <>
                        <p><strong>Evoluções:</strong></p>
                        <TextArea
                            value={evolutions}
                            onChange={(e) => setEvolutions(e.target.value)}
                            rows={6}
                            placeholder="Descreva as evoluções"
                        />
                    </>
                ) : (
                    report.evolutions ? (
                        <>
                            <p><strong>Evoluções:</strong></p>
                            <Description>{report.evolutions}</Description>
                        </>
                    ) : null
                )}

                {/* Status */}
                {editing ? (
                    <>
                        <p><strong>Status:</strong></p>
                        <Select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="active">Ativa</option>
                            <option value="inProgress">Em andamento</option>
                            <option value="resolved">Concluido</option>
                        </Select>
                    </>
                ) : (
                    // report.status ? <Description>{report.status}</Description> : null
                    report.status ? (
                        <>
                            <p><strong>Status:</strong></p>
                            <Description> {statusLabels[report.status] || report.status} </Description>
                        </>
                    )
                        : null
                )}

                {/* Protocolo Vinculado */}
                {editing ? (
                    <>
                        <p><strong>Protocolo Vinculado:</strong></p>
                        <Input
                            type="text"
                            value={linkedProtocol}
                            onChange={(e) => setLinkedProtocol(e.target.value)}
                            placeholder="Informe o protocolo vinculado"
                        />
                    </>
                ) : (
                    report.linkedProtocol ? (
                        <>
                            <p><strong>Protocolo Vinculado:</strong></p>
                            <Description>{report.linkedProtocol || "Não informado"}</Description>
                        </>
                    ) : null
                )}

                <p><strong>Câmera:</strong> {report.camera?.cameraId} - {report.camera?.name}</p>
                <p><strong>Veículo:</strong> {report.vehicle?.vehicleLicensePlate} {report?.alertType && (<> — <strong>Tipo de Alerta:</strong> {report.alertType}</>)}</p>

                <ButtonGroup>
                    {hasPermission(user, "dailyReports", "update") && (
                        <>
                            {editing ? (
                                <Button onClick={handleUpdate}
                                    style={{ backgroundColor: "#28A745" }}
                                >
                                    Salvar
                                </Button>
                            ) : (
                                <Button onClick={() => setEditing(true)}
                                    style={{ backgroundColor: "#f0ad4e" }}
                                >
                                    Editar
                                </Button>
                            )}
                        </>
                    )}

                    {/* {hasPermission(user, "dailyReports", "delete") && (
                        <Button
                            onClick={handleDelete}
                            style={{ backgroundColor: "#d9534f" }}
                        >
                            Excluir
                        </Button>
                    )} */}

                    <Button onClick={() => navigate("/daily-reports")}
                        style={{ backgroundColor: "#6C757D" }}
                    >
                        Voltar
                    </Button>
                </ButtonGroup>
            </Container>
        </MainLayout>
    );
}