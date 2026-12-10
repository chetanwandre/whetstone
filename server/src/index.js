import "dotenv/config"
import { connectDB } from "./config/db.js"
import express from "express"
import cors from "cors"
import healthRoute from "./routes/health.js"

const app = express()
const PORT = process.env.PORT || 5000
app.use(cors())
app.use(express.json())

app.use('/api/health' , healthRoute)

connectDB().then(() => {
    app.listen(PORT , () => {
        console.log(`server is running on the port ${PORT}`);
    })
})