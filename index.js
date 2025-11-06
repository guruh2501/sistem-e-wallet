require(`dotenv`).config()
const express = require('express')
const mongoose = require('mongoose')
const swaggerUi = require('swagger-ui-express')
const swaggerJsdoc = require('swagger-jsdoc')

const app = express()

// Middleware
app.use(express.json())

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Backend',
      version: '1.0.0',
      description: 'API sistem fitur pembayaran'
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT}`
      }
    ]
    ,
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
}

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api/auth', require('./src/routes/auth.routes'))
app.use('/api/membership', require('./src/routes/membership.routes'))
app.use('/api/information', require('./src/routes/information.routes'))
app.use('/api/payment', require('./src/routes/transaction.routes'))
app.use('/api/user', require('./src/routes/wallet.routes'))

// Route register and login 
const authController = require('./src/controllers/auth.controller')
app.post('/register', authController.register)
app.post('/login', authController.login)

// Route profile, update profile, update profile image
const membershipController = require('./src/controllers/membership.controller')
const authMiddleware = require('./src/middleware/auth.middleware')
app.get('/profile', authMiddleware, membershipController.getProfile)
app.put('/profile/update', authMiddleware, membershipController.updateProfile)
app.put('/profile/image', authMiddleware, membershipController.updateProfileImage)

// Route Transaction
const transactionController = require('./src/controllers/transaction.controller')
app.post('/transaction', authMiddleware, transactionController.createTransaction)
app.get('/transaction/history', authMiddleware, transactionController.getTransactionHistory)

// Route Wallet
const walletController = require('./src/controllers/wallet.controller')
app.get('/wallet/balance', authMiddleware, walletController.getBalance)
app.post('/wallet/topup', authMiddleware, walletController.topUp)

// Database Connection
mongoose.connect(process.env.MONGODB_URI, {
}).then(() => console.log(`MongoDB connected...`))
  .catch(err => console.log(err))

// Start the server 
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`)
})

  