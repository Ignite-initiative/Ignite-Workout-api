import { Request, Response } from "express";
import { WorkoutModel } from "../models/Workout";
import { Schema, z } from "zod";

const workoutModel = new WorkoutModel

export async function register(req: Request, res: Response){
     const schema = z.object({
          name: z.string(),
          date: z.coerce.date(),
          isCompleted: z.boolean(),
          userId: z.string()
     })
     const parsed = schema.safeParse(req.body);

     try {
          if(!parsed.success) return res.status(400).send({ message: parsed.error.errors })          

          await workoutModel.register(parsed.data)

          res.status(201).send({message: 'Workout Created!'})
     }
     catch(error) {
          return res.status(500).send({ message: error })
     }
}

export async function update(req: Request, res: Response) {
     const { id } = req.params 
     const schema = z.object({
          name: z.string(),
          date: z.coerce.date(),
          isCompleted: z.boolean().default(false),
          userId: z.string()
     }).partial()
     const parsed = schema.safeParse(req.body)
     
     try{
          if(!parsed.success) return res.status(400).send({ message: parsed.error.errors })
          await workoutModel.update(id, parsed.data)

          res.status(200).send("Workout Updated")
     }
     catch(error){
          res.status(500).send({message: error})
     }
}

export async function remove(req: Request, res: Response){
     const workoutId = req.params.id

     try {
          await workoutModel.delete(workoutId)

          res.status(200).send("Workout Deleted")

     }
     catch(error){
          res.status(500).send({message: error})
     }
}