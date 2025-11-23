
import React from 'react'
import type { Ticket, EstadoTicket } from '../types/ticket'
import { StatusBadge } from './StatusBadge'
import { Select } from './Select'

interface TicketTableProps {
  tickets: Ticket[]
  onCambiarEstado: (id: number, nuevoEstado: EstadoTicket) => void
}

function formatearFecha(fechaISO: string | null): string {
  if (!fechaISO) return '-'
  const fecha = new Date(fechaISO)
  return fecha.toLocaleString()
}

export const TicketTable: React.FC<TicketTableProps> = ({
  tickets,
  onCambiarEstado,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 border border-slate-200">
      <h2 className="text-lg font-semibold text-slate-800 mb-4">
        Lista de Solicitudes / Tickets
      </h2>

      {tickets.length === 0 ? (
        <p className="text-sm text-slate-500">
          Aún no hay tickets creados. Agrega uno usando el formulario de arriba.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50">
              <tr className="text-left">
                <th className="px-3 py-2">Título</th>
                <th className="px-3 py-2">Prioridad</th>
                <th className="px-3 py-2">Estado</th>
                <th className="px-3 py-2">Responsable</th>
                <th className="px-3 py-2">Fecha creación</th>
                <th className="px-3 py-2">
                  Fecha último cambio de estado
                </th>
                <th className="px-3 py-2">Cambiar estado</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map(ticket => (
                <tr
                  key={ticket.id}
                  className="border-t border-slate-100 hover:bg-slate-50"
                >
                  <td className="px-3 py-2 align-top">
                    <div className="font-medium text-slate-800">
                      {ticket.titulo}
                    </div>
                    <div className="text-xs text-slate-500">
                      {ticket.descripcion}
                    </div>
                  </td>
                  <td className="px-3 py-2 align-top">{ticket.prioridad}</td>
                  <td className="px-3 py-2 align-top">
                    <StatusBadge estado={ticket.estado} />
                  </td>
                  <td className="px-3 py-2 align-top">
                    {ticket.responsable}
                  </td>
                  <td className="px-3 py-2 align-top">
                    {formatearFecha(ticket.fechaCreacion)}
                  </td>
                  <td className="px-3 py-2 align-top">
                    {formatearFecha(ticket.fechaUltimoCambioEstado)}
                  </td>
                  <td className="px-3 py-2 align-top">
                    <Select
                      label=""
                      name={`estado-${ticket.id}`}
                      value={ticket.estado}
                      onChange={value =>
                        onCambiarEstado(ticket.id, value as EstadoTicket)
                      }
                      options={[
                        { value: 'Abierto', label: 'Abierto' },
                        { value: 'En Proceso', label: 'En Proceso' },
                        { value: 'Resuelto', label: 'Resuelto' },
                        { value: 'Cerrado', label: 'Cerrado' },
                      ]}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
