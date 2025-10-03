import express from 'express'

import cors from 'cors'

import * as db from './data/db.js'

import bcrypt from "bcrypt"

const PORT = 3000

const app = express()

app. use(express.json())
app.use(cors())
app.use(express.static('public'))

app.get('/users', (req, res) => {
    const users = db.getUsers()
    res.json(users)
})
app.get('/users/:id', (req, res) => {
    const users = db.getUsersById(+req.params.id)
    if (!user) {
        return res.status(404).json({message: "User not found"})
    }
    res.json(users)
})
app.post('/users',(req, res) => {
    const {email, password} = req.body
    if (!email || !password) {
        return res.status(400).json({message: "Invalid data"})
    }

    const salt = bcrypt.genSaltSync(12) //alap esetben 10 szer futtatja le a titkosítást
    const hashedPassword = bcrypt.hashSync(password, salt)
    const saved = db.saveUser(email, hashedPassword)
    const user = db.getUsersById(saved.lastInsertRowid)
    res.status(201).json(user)


})
app.post('/login', async (req, res) => {
const {email, password} = req.body
if (!email || !password) {
        return res.status(400).json({message: "Invalid data"})
    }
    const user = db.getUsersByEmail(email)
if ( await bcrypt.compare(password, user.password)) {
    return res.status(403).json({message: "Invalid data"})

}
res.json(user);
})
app.use((err, req, res, next) =>{
    res.status(500)({error: err.message})
})

app.listen(PORT, () => {
    console.log('Server runs on 3000 port')
})