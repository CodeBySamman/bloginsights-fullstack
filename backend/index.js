import connectToMongoDB from './db.js'
import  express from 'express'
import authRoutes from './routes/auth.js'
 import blogRoutes from './routes/blogs.js'
import cors from 'cors';
import dotenv from "dotenv";

dotenv.config({ path: './backend/.env' })

 connectToMongoDB()

const app = express()
app.use(express.json());
const port = process.env.PORT || 5010



app.use(
  cors({
    origin: true,
    credentials: true,
  })
);


app.use("/api/auth",authRoutes)
 app.use("/api/blog",blogRoutes)

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})