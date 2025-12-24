import * as ticketService from "../services/ticketServices.js";

export function getAllTickets(req, res, next) {
  const tickets = ticketService.getTickets(req.query);
  res.json(tickets);
}

export function createTicket(req, res, next) {
  const ticket = ticketService.createTicket(req.body);
  res.status(201).json(ticket);
}