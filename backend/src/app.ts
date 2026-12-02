import express from "express";
import router  from "./rutas/rutero";
import cors from "cors";

const PORT = 3000;

const app = express();
app.use(cors());

app.use(express.json());

app.use("/api",router);



app.listen(PORT, () => {
  console.log(`servidor corriendo en http://localhost:${PORT}`);
})


