const express = require('express')
const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()
const app = express()

app.use(express.json())

app.get('/comidas', async (req, res) => { 
    try {
        const comidas = await prisma.comida.findMany()
        res.json(comidas)
    } catch (error) {
        res.status(500).json({
            error: 'Erro ao buscar comidas.'
        })
    }
})

app.get('/comidas/:id', async (req, res) => {
    const id = parseInt(req.params.id)
    if (isNaN(id)) {
        return res.status(400).json({
            error: 'ID inválido'
        })
    }

    try {
        const comida = await prisma.comida.findUnique({
            where: { id: id }

        })

        if (!comida) {
            return res.status(404).json({
                error: 'Comida não encontrada'
            })
        }

        res.json(comida)
    } catch (error) {
        res.status(500).json({
            error: 'Erro ao buscar comida'
        })
    }
})

const PORT = 3000
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
})
