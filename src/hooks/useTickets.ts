import { useEffect, useState } from 'react'
import type { Ticket, EstadoTicket, Prioridad } from '../types/ticket'

const STORAGE_KEY = 'seguimiento-solicitudes-tickets'

interface NuevoTicketPayload {
  titulo: string
  descripcion: string
  prioridad: Prioridad
  responsable: string
}

function cargarTicketsDesdeLocalStorage(): Ticket[] {
  if (typeof window === 'undefined') return []
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (!data) return []
    return JSON.parse(data) as Ticket[]
  } catch (error) {
    console.error('Error leyendo tickets de Local Storage', error)
    return []
  }
}

export function useTickets() {
  const [tickets, setTickets] = useState<Ticket[]>(() => cargarTicketsDesdeLocalStorage())

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tickets))
  }, [tickets])

  function crearTicket(payload: NuevoTicketPayload) {
    const ahora = new Date()

    const nuevoTicket: Ticket = {
      id: Date.now(),
      titulo: payload.titulo,
      descripcion: payload.descripcion,
      prioridad: payload.prioridad,
      responsable: payload.responsable,
      fechaCreacion: ahora.toISOString(),
      estado: 'Abierto',              
      fechaUltimoCambioEstado: null, 
    }

    setTickets(prev => [...prev, nuevoTicket])
  }

  function actualizarEstado(id: number, nuevoEstado: EstadoTicket) {
    const ahora = new Date()

    setTickets(prev =>
      prev.map(ticket => {
        if (ticket.id !== id) return ticket

        if (ticket.estado === nuevoEstado) return ticket

        const fechaUltimoCambio =
          nuevoEstado === 'Abierto'
            ? ticket.fechaUltimoCambioEstado
            : ahora.toISOString()

        return {
          ...ticket,
          estado: nuevoEstado,
          fechaUltimoCambioEstado: fechaUltimoCambio,
        }
      }),
    )
  }

  return {
    tickets,
    crearTicket,
    actualizarEstado,
  }
}
