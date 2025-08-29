import {Router} from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import authMiddleware from "../middleware/auth.middleware";

const router = Router();

//banco de dados dos usuários
const users = [];

//Rota do registro
router.post("/register", async (req, res) =>{
    const {username, password} = req.body;

    const userExist = users.find((u) => u.username === username);
    if(userExist){
        return res.status(400).json({message: "Usuário já existe"});
    }

    const hashPassword = await bcrypt.hash(password, 10);
    users.push({username,password:hashPassword});
    res.json({message:"Usuário registrado com sucesso"})

    const isPasswordValid = await bcrypt.compare(password, user, password);  
    if(!isPasswordValid){
        return res.status(400).json({message:"Senha inválida"})
    }

    const token = jwt.sign({username}, "secreta123", {expireIn:"1h"});
    res.json({token});

    //rota protegida
    
});

export default router;
