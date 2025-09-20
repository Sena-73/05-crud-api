const express = require('express')
const router = express.Router()

//mapeamento dos endpoints e a lógica
//lista de pessoas para simular um banco de dados
let pessoas = [
    {
        id: 1,
        nome: "João Pedro",
        CPF: "02863647199",
        email: "joao@pedro.com",
        dataNascimento: "19/11/2005"
    },
    {
        id: 2,
        nome: "Maria",
        CPF: "66954878120",
        email: "maria@vitoria.com",
        dataNascimento: "18/10/2005"
    }
]

//criar
//post /pessoas
router.post('/pessoas', (req, res, next) => {
    const {nome, cpf, email, dataNascimento} = req.body
    //validar se todos os dados vinheram
    if(!nome || !cpf || !email || !dataNascimento) {
        return res.status(400).json({error: "nome, cpf, email e data de nascimento são obrigatorios!!!!!"})
    }
    //validar se o cpf existe
    const pessoa = pessoas.find(pessoa => pessoa.cpf == cpf)
    if(pessoa) {
        return res.status(409).json({erro: "CPF já cadastrado!!!!"})
    }
    //cadastrar pessoa na lista
    const novaPessoa = {
        id: Date.now(),
        nome,
        cpf,
        email,
        dataNascimento
    }
    //inserir a nova pessoa na lista
    pessoas.push(novaPessoa)
    res.status(201).json({message: "Pessoa cadastrada!!!!", novaPessoa})
})

//listar todos
//get /pessoas
router.get('/pessoas', (req, res, next) => {
  res.json(pessoas)
})

//buscar um
// get /pessoas/id
router.get('/pessoas/:id', (req, res, next) => {
    const idRecebido = req.params.id
    const pessoa = pessoas.find(p => p.id == idRecebido)
    if (!pessoa) {
        return res.status(404).json({error: "Pessoa não encontrada"})
    }

    res.json(pessoa)
})


//editar
// put /pessoas/id
router.put('/pessoas/:id', (req, res, next) => {
    const idRecebido = req.params.id
    const {nome, email, dataNascimento} = req.body
    //validar se os dados vinheram
    if (!nome || !email || !dataNascimento) {
        return res.status(400).json({error: "nome, email e data de nascimento são obrigatorios"})
    }

    //validar se a pessoa com aquele ID existe na lista
    const pessoa = pessoas.find(pessoa => pessoa.id == idRecebido)
    if (!pessoa) {
        return res.status(404).json({error : "Pessoa não encontrada!!!"})
    }
    //sobrescrevo os dados da pessoa para atualizar
    pessoa.nome = nome
    pessoa.email = email
    pessoa.dataNascimento = dataNascimento
    res.json({message: "Dados atualizados com sucesso!!!"})

})


//edeltar
//delet /pessoas/id
router.delete('/pessoas/:id', (req, res, next) => {
const idRecebido = req.params.id
const pessoa = pessoas.find(pessoa => pessoa.id == idRecebido)
if (!pessoa) {
    return res.status(404).json({error: "Pessoa Não encontrada!!!"})
}
//sobrescrever a lista com uma nova sem a pessoa do idrecebido
pessoas = pessoas.filter(pessoa => pessoa.id != idRecebido)

res.json({message: "Pessoa excluída com sucesso"})
})





module.exports = router





















