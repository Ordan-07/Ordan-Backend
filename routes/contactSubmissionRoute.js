import express from "express";
import { createContactSubmission, getContactSubmissions, deleteContactSubmission } from "../controllers/contactSubmissionController.js";
import adminAuth from "../middleware/adminAuth.js";

const contactSubmissionRouter = express.Router();

contactSubmissionRouter.post('/submit', createContactSubmission);
contactSubmissionRouter.get('/list', adminAuth, getContactSubmissions);
contactSubmissionRouter.delete('/delete/:id', adminAuth, deleteContactSubmission);

export default contactSubmissionRouter;
