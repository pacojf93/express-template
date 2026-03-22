require('dotenv').config()
const path = require('node:path')
const { PORT } = process.env
const express = require('express')
const router = require('./routes/resourceRouter')

const app = express()

app.set('views', path.join(__dirname, 'views'))
app.set('view engine', 'ejs')

app.use(express.urlencoded({ extended: true })) //parses form into js object in req.body


app.use('/', router)

app.listen(Number(PORT), () => {
    console.log(`Express server running on port: ${PORT}`)
})