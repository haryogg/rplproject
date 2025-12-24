import { Router } from "express";
import { getAllTickets, createTicket } from "../controllers/ticketController.js";
import { validateBody } from "../middlewares/validate.js";
import { createTicketSchema } from "../validation/ticketSchema.js";

const router = Router();

router.get("/", getAllTickets);
router.post("/", validateBody(createTicketSchema), createTicket);

export default router;