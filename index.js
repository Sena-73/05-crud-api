const express = require('express')
const app = express()

//intermediarios
const cors = require('cors')
//habilitar o browser para mandar uma requisição
app.use(cors())
//habilita receber jason como corpo da requisição
app.use(express.json())

//log
app.use((req, res, next) => {
    console.log("---------###LOG DA REQUISIÇÃO###----------")
    console.log("TIME: ", new Date().toLocaleString())
    console.log("METODO: ", req.method)
    console.log("Rota: ", req.url)
    next()
})




//roteadores
const PessoalController = require('./routes/PessoaController')
app.use(PessoalController)


//executa
app.listen(3000, () => {
    console.log("API rodando em http://localhost:3000")
})





