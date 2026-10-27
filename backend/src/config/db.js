import {Pool} from 'pg'
import dotenv from 'dotenv'

dotenv.config()

const db = new Pool({host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,})

db.connect()
.then((client)=>{
    console.log("Estas conectado a la base de datos")
})
.catch((error)=>{
    console.log(`Hay un error, ${error}`)
})

export default db