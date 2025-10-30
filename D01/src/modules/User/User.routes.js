import { Router } from "express";
import { addUser, deleteUser, updateUser } from "./User.controller.js";

const router = Router();

router.post('/addUser', addUser);
router.delete('/deleteUser', deleteUser);
router.put('/updateUser', updateUser);

export default router;