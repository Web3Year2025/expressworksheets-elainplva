import { Request, Response } from 'express';
import { collections } from '../database';
import { User } from '../models/users';
import { ObjectId } from 'mongodb';
import * as argon2 from 'argon2';
import { createUserSchema } from '../models/users';
import { date } from 'zod';


export const getUsers = async (req: Request, res: Response) => {

  try {

    const users = (await collections.users?.find({}).toArray()) as unknown as User[];
    res.status(200).send(users);

  } catch (error) {
    if (error instanceof Error)
    {
     console.log(`issue with inserting ${error.message}`);
    }
    else{
      console.log(`error with ${error}`)
    }
    res.status(500).send(`Unable to fetch user`);
 }

};


export const getUserById = async (req: Request, res: Response) => {
  //get a single  user by ID from the database

  let id: string = req.params.id;
  try {
    const query = { _id: new ObjectId(id) };
    const user = (await collections.users?.findOne(query)) as unknown as User;

    if (user) {
      res.status(200).send(user);
    }
  } catch (error) {
    if (error instanceof Error)
    {
     console.log(`issue with inserting ${error.message}`);
    }
    else{
      console.log(`error with ${error}`)
    }
    res.status(404).send(`Unable to find matching document with id: ${req.params.id}`);
  }
};


export const createUser = async (req: Request, res: Response) => {
  const { name, phonenumber, email, dob, password,role } = req.body;
  try {
    const existingUser = await collections.users?.findOne({ email: req.body.email })

    if (existingUser) {
      res.status(400).json({ "error": "existing email" });
      return;
    }

    const newUser: User = {
      name: name, phonenumber: phonenumber, email: email, dob: dob,
      dateJoined: new Date(), lastUpdate: new Date()
    }
    newUser.hashedPassword = await argon2.hash(req.body.password)
    const result = await collections.users?.insertOne(newUser)

    if (result) {
      res.status(201).location(`${result.insertedId}`).json({ message: `Created a new user with id ${result.insertedId}` })
    }
    else {
      res.status(500).json({ "error": "Failed to create a new user." });
    }
  }
  catch (error) {
    if (error instanceof Error) {
      console.log(`issue with inserting ${error.message}`);
    }
    else {
      console.log(`error with ${error}`)
    }
    res.status(500).json({ "error": "Failed to create a new user." });
  }
};


export const updateUser = (req: Request, res: Response) => {
  
  console.log(req.body); 

  res.json({"message": `update user ${req.params.id} with data from the post message`})
};

export const deleteUser = (req: Request, res: Response) => {

  res.json({"message": `delete user ${req.params.id} from the database`})
};