import 'dotenv/config'
import express from "express"
import cors from "cors"
import mongoose from "mongoose";
import router from "./router/index.js";

const app = express()
const PORT =  Number(process.env.PORT) || 8080

app.use(express.json())
app.use(cors())

mongoose.connect('mongodb+srv://zusupovaerkinai_db_user:eUWREsQvkyfCj5BX@cluster0.fszwoeo.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log("MongoDB connects: SUCCESS"))
  .catch((err) => console.log("ERROR MongoDB connect", err))


app.use('/', router)

const start = () => {
  try {

    if (PORT === 8080) {
      console.log('ENV FILE не подключился')
    }

    app.listen(PORT, () => {
      console.log(`Сервер запущен на: http://localhost:${PORT}`)
    })

  } catch (err) {
    console.log(err.message)
  }
}

start()