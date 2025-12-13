import express, {Router} from 'express';
import { validate } from '../middleware/validate.middleware';
import { validJWTProvided } from '../middleware/auth.middleware';
import { createUserSchema } from '../models/users';
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/users';


const router: Router = express.Router();

router.get('/', getUsers);
router.get('/:id', getUserById);
router.post('/', validate(createUserSchema), createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);
router.delete('/:id', validJWTProvided, deleteUser);
router.put('/:id', validJWTProvided, updateUser);

export default router;