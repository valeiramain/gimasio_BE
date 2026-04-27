import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import connectDB from './src/server/db.js'
import socioRoutes from './src/routes/socio.routes.js'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(morgan('dev'))
app.use(express.json())

app.use('/api/socios', socioRoutes)

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en puerto ${PORT}`)
    })
})