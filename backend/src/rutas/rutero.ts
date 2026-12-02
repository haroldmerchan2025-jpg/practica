import {Router} from "express";
import { crearComentario } from "../controladores/controlador";

const router = Router();

router.get("/prueba", (_req,res)=>{
    res.status(200).json({ok: "true", mensaje: "funcionando correctamente"});

})

router.post("/comentario", crearComentario);

export default router;