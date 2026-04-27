import mongoose from 'mongoose'

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB)
        console.log('MongoDB conectada correctamente')
    } catch (error) {
        console.error('Error al conectar MongoDB:', error.message)
        process.exit(1)
    }
}

export default connectDB