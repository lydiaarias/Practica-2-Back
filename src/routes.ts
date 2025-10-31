import { Router } from "express";
import { getDb } from "./mongo";
import { ObjectId } from "mongodb";

const router = Router();

// Función para obtener la colección
const collection = () => getDb().collection("Mongo");

// Obtener todos los libros
router.get("/", async (_req, res) => {
  try {
    const books = await collection().find().toArray();
    res.status(200).json(books);
  } catch (error) {
    res.status(404).json(error);
  }
});

//Crear un libro 
router.post("/", async (req, res) => {
  try {
    const now = new Date();
    const newTitle = req.body?.title;
    const newAuthor = req.body?.author;
    const newPages = req.body?.pages;
        if (
      newTitle &&
      newAuthor &&
      typeof newTitle === "string" &&
      typeof newAuthor === "string"
    ) {

    const book = {
        ...req.body,
        createdAt: now,
        updatedAt: now,
    };
      const result = await collection().insertOne(book);
      const idMongo = result.insertedId;
      const libroCreado = await collection().findOne({ _id: idMongo });
      res.status(201).json(libroCreado);
    } else {
      res.status(400).json({ message: "Invalid input body" });
    }
  } catch (err) {
    res.status(400).json(err);
  }
});

//Actualizar un libro
router.put("/:id", async (req, res) => {
    try{
        const now = new Date();
        const updatedBook = {
            ...req.body,
            updatedAt: now,
        };
        const result = await collection().updateOne(
            { _id: new ObjectId(req.params?.id) },
            { $set: updatedBook }
        );
        res.json({result}); 
    }
    catch(error){                   
        res.status(400).json(error);
    }
});

// Eliminar un libro
router.delete("/:id", async (req, res) => {
     try{
        const result = await collection().deleteOne(
            { _id: new ObjectId(req.params?.id) });
        res.json({result}); 
    }
    catch(error){                   
        res.status(400).json(error);
    }
});

export default router;;

