import connectToMongoDB from './db.js'
import  express from 'express'
import authRoutes from './routes/auth.js'
 import blogRoutes from './routes/blogs.js'
import cors from 'cors';

 connectToMongoDB()

const app = express()

const port = process.env.PORT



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