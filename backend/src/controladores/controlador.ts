import {Request, Response} from "express";
import { pool } from "../configuracion/db";

export const crearComentario = async (req: Request, res: Response) => {

    const { nombre, comentario } = req.body;

    try {
        const query = `INSERT INTO comentarios 
        (nombre, comentario)
            values('${nombre}', '${comentario}') `

        await pool.query(query);


        res.status(201).json({
            ok : true,
            mensaje: "comentario creado correctamente"
        })
    }catch (error) {
        res.status(500).json({
            ok: false,
            mensaje: "Error al crear el comentario"
        })
    }
}