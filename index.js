import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose";

//Route connexion with the database
const mongodbRoute =
  "mongodb+srv://test_user_1:test_user_1@cluster0.w7x1d50.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

async function start() {
  try {
    await mongoose.connect(mongodbRoute);
    app.listen(PORT, () => {
      console.log(`API is listening on port ${PORT}`);
    });
    console.log("Conexion con Mongo correcta");
  } catch (error) {
    console.log(`Error al conectar a la base de datos: ${error.message}`);
  }
}

start();
