let tickets = [];
let idCounter = 1;

export function getTickets() {
  return tickets;
}

export function createTicket(data) {
  const ticket = {
    id: idCounter++,
    title: data.title,
    description: data.description ?? "",
    priority: data.priority ?? "medium",
    status: "open",
    createdAt: new Date()
  };

  tickets.push(ticket);
  return ticket;
}