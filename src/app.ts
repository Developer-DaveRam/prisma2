import expres from 'express'
import dotenv from 'dotenv'
import swaggerUi from "swagger-ui-express";
import swaggerFile from '../src/swagger/swagger-output.json'
import userRouter from './router/UserRouter';
import cors from 'cors'
import movieRouter from './router/MovieRouter';

dotenv.config()
const app = expres()
const PORT = 5011
app.use(cors())


app.use(expres.json())
app.use(expres.urlencoded({extended:true}))

app.use("/swagger", swaggerUi.serve, swaggerUi.setup(swaggerFile));
app.use("/api",userRouter)
app.use("/api",movieRouter)
app.listen(PORT,()=>{
  console.log(`server is running on port http://localhost:${PORT}`)
})


