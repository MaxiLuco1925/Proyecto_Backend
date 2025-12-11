import React, { useState, useEffect } from 'react';

const FormReserva = ({ reserva, onGuardar, onCancelar }) => {
    const [formData, setFormData] = useState({
        mesa: '',
        fecha_reserva: '',
        hora_reserva: '',
        cantidad_personas: 1,
        observacion: '',
        estado: 'RESERVADO'
    });

    const [mesas, setMesas] = useState([]);

    useEffect(() => {
        fetch('http://localhost:8000/api/mesas/')
            .then(res => res.json())
            .then(data => setMesas(data))
            .catch(err => console.error("Error cargando mesas:", err));

        if (reserva) {
            setFormData({
                mesa: reserva.mesa,
                fecha_reserva: reserva.fecha_reserva,
                hora_reserva: reserva.hora_reserva,
                cantidad_personas: reserva.cantidad_personas,
                observacion: reserva.observacion || '',
                estado: reserva.estado
            });
        }
    }, [reserva]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onGuardar(formData);
    };

    return (
        <form className="form-reserva" onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Mesa:</label>
                <select
                    name="mesa"
                    value={formData.mesa}
                    onChange={handleChange}
                    required
                >
                    <option value="">Seleccione una mesa...</option>
                    {mesas.map(mesa => (
                        <option key={mesa.id} value={mesa.id}>
                            Mesa {mesa.numero} (Capacidad: {mesa.capacidad})
                        </option>
                    ))}
                </select>
            </div>

            <div className="form-group">
                <label>Fecha:</label>
                <input
                    type="date"
                    name="fecha_reserva"
                    value={formData.fecha_reserva}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Hora:</label>
                <input
                    type="time"
                    name="hora_reserva"
                    value={formData.hora_reserva}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Cantidad de Personas:</label>
                <input
                    type="number"
                    name="cantidad_personas"
                    min="1"
                    max="15"
                    value={formData.cantidad_personas}
                    onChange={handleChange}
                    required
                />
            </div>
            <div className="form-group">
                <label>Estado:</label>
                <select
                    name="estado"
                    value={formData.estado}
                    onChange={handleChange}
                    required
                >
                    <option value="">Seleccione un estado...</option>
                    <option value="RESERVADO">Reservado</option>
                    <option value="COMPLETADA">Completada</option>
                    <option value="ANULADA">Anulada</option>
                    <option value="NO_ASISTEN">No Asisten</option>
                </select>
            </div>

            <div className="form-group">
                <label>Observación (Opcional):</label>
                <textarea
                    name="observacion"
                    value={formData.observacion}
                    onChange={handleChange}
                />
            </div>

            <div className="form-actions">
                <button type="submit" className="btn-guardar">
                    {reserva ? 'Actualizar' : 'Crear'} Reserva
                </button>
                <button type="button" className="btn-cancelar" onClick={onCancelar}>
                    Cancelar
                </button>
            </div>
        </form>
    );
};

export default FormReserva;
