import express from "express";
import cors from "cors";
import {prisma} from "./lib/prisma.ts";

const app = express();
const PORT = 3000;
app.use(express.json());
app.use(cors());

app.get("/Usuario", async (req, res) =>{
    try{

const usuario = await prisma.usuario.findMany()
res.json(usuario)
}  catch(error){
    res.status(500).json({erro: "Erro ao retornar dados"})
}

})

app.post("/Usuario", async(req, res) =>{
    const { email, senha, bio, fotoUrl } = req.body;
    const novoUsuario = await prisma.usuario.create({
        data:{
            email,
            senha,
            perfil: { 
                create: {bio, fotoUrl}
            }
        },
        include: {perfil: true}
    })
    res.status(201).json(novoUsuario)
})

app.put("/Usuario/:id", async (req, res) =>{
    const {id} = req.params; 
    const {email, senha, bio, fotoUrl} = req.body;

    const usuarioAtualizado = await prisma.usuario.update({
    where: {id: Number (id)},
    data: {email, senha, perfil: {upsert: {
        create: {bio, fotoUrl}, 
        update: {bio, fotoUrl}
        }
    }
},
    include: {perfil: true}
        })
    res.json(usuarioAtualizado)
})

app.delete("/Usuario/:id", async(req, res) =>{
    const {id} = req.params;
    await prisma.usuario.delete({
        where: {id: Number(id)}
    })
    res.status(204).send()
})

app.listen(PORT, () => {
    console.log("Servidor rodando em https://Localhost:$(PORT)")
})