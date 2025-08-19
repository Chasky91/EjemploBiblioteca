import mysql from "mysql2/promise"
import { config } from "../config.db.js"

// Create the connection to database
const conexion = await mysql.createConnection(config)

async function buscarTodos() {
    const resultado = await conexion.query(
        "SELECT  * FROM Alumnos;",
      )
      return resultado[0]
}


  const buscarUno = async(id) =>{
    const resultados = await conexion.query(
      'SELECT * FROM Alumnos WHERE id_alumno = ?;',[id]
    ) 
  return  resultados[0]
}

// funcion crear
const  crear = async (alumno) => {
  // acá inserto
  const resultado = await conexion.query(
    'INSERT INTO Alumnos (nombre, apellido, curso) VALUES (?, ?, ?)',
    [ alumno.nombre, alumno.apellido,alumno.curso ]
  )
  // aca selecciono
  const alumNuevo = await conexion.query(
    `SELECT * FROM Alumnos WHERE id_alumno = ?`, [alumno.id_alumno]
  )
   
  return  alumNuevo[0]
}




const actualizar  = async (alumno, dni) => {

  // recupro las poriedades del objeto json --> alumno
  const nombre = alumno.nombre
  const apellido = alumno.apellido
  const email = alumno.gmail  
  // sentencia sql
  const sql = 'UPDATE Alumnos SET nombre = ?, apellido = ?, email = ? WHERE dni = ?';
  // Aca  estan las varibles a utilizar en la actualizacion
  const values = [nombre, apellido, email, dni]
  //ejecuto la sentencia
  await conexion.execute(sql, values)
  const select = 'SELECT * FROM Alumnos WHERE DNI = ?' // sentencia sql pararecuperar registro actualizado
  const result = await conexion.execute(select, [dni]) // ejecuto la sentencia
  return result[0]
}
/*let AlumnosEJ = { 
  "nombre": "Josesito", 
  "apellido":"Konaszchuk", 
  "gmail":'Konaszchuk@gmail.com'
}
console.log(await actualizar(AlumnosEJ , 49963852 ))*/

const eliminarUno  = (dni) => {

  const sql = 'DELETE FROM Alumnos WHERE dni= ?;'
  const values = [dni]

  conexion.execute()
}

const  alumnoModel = {
    buscarTodos,
    buscarUno,
    crear,
    actualizar,
    eliminarUno
}
export default alumnoModel