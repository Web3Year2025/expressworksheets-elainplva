import { ObjectId } from "mongodb";
import { z } from "zod";
import Joi from "joi";

export interface User {
  _id?: ObjectId;
  name: string;
  phonenumber: string;
  email: string;
  dob?: Date;
  dateJoined?: Date;
  lastUpdate?: Date;
  password?: string;
  hashedPassword?: string;
  role?: Role;


}

export enum Role {
  admin = 'admin',
  editor = 'editor',
  none = ''
}

export const ValidateUser = (user: User) => {
  const userJoiSchema = Joi.object<User>({
    name: Joi.string().min(3).required(),
    phonenumber: Joi.string().min(10),
    email: Joi.string().email().required(),
    password: Joi.string().max(64)
  });
  return userJoiSchema.validate(user);
}

export const createUserSchema = z.object({
  name: z.string().min(1),
  email: z.email(),
  dob: z.coerce.date(),
  phonenumber: z.string(),
  password: z.string().min(6),
  role: z.enum(['admin', 'editor', ''])


});
