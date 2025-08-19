import express from 'express'
import { routerAlumno } from './router/alumnoRouter.js'
import cors from 'cors'

//creo el servidor
const app = express()
app.use(express.json())
app.use(cors())

app.use("/alumnos", routerAlumno)
app.get("/", (req, res) => {
    res.send("Hola desde  el Servidor")
})


const PUERTO = 5000

app.listen(PUERTO, () => {
    console.log("Servidor andando", )
})