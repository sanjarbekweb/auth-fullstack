import express from 'express'
import cors from 'cors'
import { MongoClient } from 'mongodb'
import bcrypt from 'bcrypt'

const mongodb = new MongoClient('mongodb://localhost:27017/test')
await mongodb.connect()

const emailsCollection = mongodb.db().collection('emails')

const server = express()
server.use(cors())
server.use(express.json())

server.get('/emails', async (req, res) => {
	const users = await emailsCollection.find().toArray()
	res.send(users)
})


server.post('/register', async (req, res) => {
	const { email, password, username } = req.body


	const exist = await emailsCollection.findOne({ email })
	if (exist) {
		return res.status(400).send({ message: 'Bunday email mavjud' })
	}


	const hashedPassword = await bcrypt.hash(password, 10)


	await emailsCollection.insertOne({ email, password: hashedPassword, username })

	res.send({ message: "Muvaffaqiyatli ro'yxatdan o'tdingiz" })
})

server.post('/login', async (req, res) => {
	const { email, password } = req.body

	const user = await emailsCollection.findOne({ email })
	if (!user) {
		return res.status(401).send({ message: 'Email yoki parol noto‘g‘ri' })
	}

	const isMatch = await bcrypt.compare(password, user.password)

	if (isMatch) {
		res.send({ message: 'Hush kelibsiz', user })
	} else {
		res.status(401).send({ message: 'Email yoki parol noto‘g‘ri' })
	}
})

server.listen(3000, () => console.info('ishlayapti'))

//   {
//     name: "Ali",
//     email: "ali@gmail.com",
//     password: "$2b$12$NGjQNPuKE1hru9FHToJ3I.ELWvvam9kcEu6fFmySWFHGKvCRgFHja"
//   },
//   {
//     name: "Vali",
//     email: "vali@gmail.com",
//     password: "$2b$12$B/009MQO7oofST4FkFLtheGX1qOIcOe.bZDYDWCsutISHzBbNPDE2"
//   },
//   {
//     name: "Hasan",
//     email: "hasan@gmail.com",
//     password: "$2b$12$Uhtpqsg.aCY4MbGPFKQCrOuQWt/8ZpJKr/ZeHgR5bO7KRwe60JrrS"
//   },
//   {
//     name: "Husan",
//     email: "husan@gmail.com",
//     password: "$2b$12$PYRuFUAIZtMcwhHeTLIcx.yXzCBFEQo4XKMc3VveGu0u2LSJhL6HG"
//   },
//   {
//     name: "Aziz",
//     email: "aziz@gmail.com",
//     password: "$2b$12$OySzpxp7vYZIzOawqoaUIeCF1RXrgdnywdzJDFtP42EfuT6R9GgwK"
//   },
//   {
//     name: "Sardor",
//     email: "sardor@gmail.com",
//     password: "$2b$12$eqBQuanu0IJBZG4521OzGeUD7qCjbyQvOrCJRBAGup0UwRU7QwuZm"
//   },
//   {
//     name: "Jasur",
//     email: "jasur@gmail.com",
//     password: "$2b$12$6xEGX3zC.DSOwsJ.5ps9p.wgJfjJdKskMv5xrABKRdCqf.WVkZV/C"
//   },
//   {
//     name: "Rustam",
//     email: "rustam@gmail.com",
//     password: "$2b$12$AjtoxI2SVnn4GTqY1bsn/utrYk4AzTgIMrtxyCA.hkVJ2/zPLpRrS"
//   },
//   {
//     name: "Dilshod",
//     email: "dilshod@gmail.com",
//     password: "$2b$12$hXfZa7CIjBhDkaEi/EpOu.VCbPUqVg7xdnXNl01BiznqfelOIdZ9e"
//   },
//   {
//     name: "Bekzod",
//     email: "bekzod@gmail.com",
//     password: "$2b$12$5Z7kmzvhsUY51YwE.HM8pOSy955kpWGgibwPWpz.kABsthudNGWXC"
//   },
//   {
//     name: "Umid",
//     email: "umid@gmail.com",
//     password: "$2b$12$cdYNg.L.4Qb/ugFYBoA7buRGrAv8Bww1bXVj2LbbkfAQrMzVbz1tW"
//   },
//   {
//     name: "Shoxrux",
//     email: "shoxrux@gmail.com",
//     password: "$2b$12$Fb8q8aDZOotN4VcHDzjO/OlhGSefK9iP6MMJO29j.HM1OUkNKxCjS"
//   }
