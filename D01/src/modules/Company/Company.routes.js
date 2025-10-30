import { Router } from "express";
import { addCompany, deleteCompany, updateCompany } from "./Company.controller.js";

const router = Router();

router.post('/addCompany', addCompany);
router.delete('/deleteCompany', deleteCompany);
router.patch('/updateCompany', updateCompany);

export default router;