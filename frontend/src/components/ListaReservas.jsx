import React from 'react';
import '../App1.css';

const ListaReservas = ({ reservas, onEditar, onEliminar }) => {
    return (
        <div className="lista-reservas">
            <table className="tabla-reservas">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Cliente</th>
                        <th>Teléfono</th>
                        <th>Mesa</th>
                        <th>Fecha</th>
                        <th>Hora</th>
                        <th>Personas</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {reservas.map((reserva) => (
                        <tr key={reserva.id}>
                            <td>{reserva.id}</td>
                            <td>{reserva.cliente_nombre}</td>
                            <td>{reserva.cliente_telefono}</td>
                            <td>Mesa {reserva.mesa_numero}</td>
                            <td>{reserva.fecha_reserva}</td>
                            <td>{reserva.hora_reserva}</td>
                            <td>{reserva.cantidad_personas}</td>
                            <td>
                                <span className={`estado ${reserva.estado.toLowerCase().replace('_', '-')}`}>
                                    {reserva.estado}
                                </span>
                            </td>
                            <td className="acciones">
                                <button
                                    className="btn-editar"
                                    onClick={() => onEditar(reserva)}
                                >
                                    Actualizar
                                </button>
                                <button
                                    className="btn-eliminar"
                                    onClick={() => onEliminar(reserva.id)}
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ListaReservas;
