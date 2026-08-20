
import express from 'express'
import pool from './db.js'

const app = express()

app.use(express.json())


app.post('/usuarios', async (req, res) => {
try{
    const {nome, idade, email} = req.body

    const resultado = await pool.query(
           'INSERT INTO usuarios (nome, idade, email) VALUES ($1, $2, $3) RETURNING *',
            [nome, idade, email]
    )

    res.status(201).json(resultado.rows[0])

} catch(error) {

  console.error(error)
  res.status(500).json({ erro: 'Erro ao criar usuarios'})

}

})

app.get('/usuarios/:id', async (req, res) => {

    try {
              
        const {id} = req.params

        const resultado = await pool.query(
            'SELECT * FROM usuarios WHERE id = $1',
             [id]
        )

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                erro: 'Usuário não encontrado'
            })
        }

        res.status(200).json(resultado.rows[0])

    } catch (error) {

        console.error(error)
        res.status(500).json({ erro: 'Erro ao buscar usuários' })

    }

})

app.put('/usuarios/:id', async (req,res) => {
    try {

        const { id } = req.params
        const {nome, idade, email } = req.body

        const resultado = await pool.query(
              'UPDATE usuarios SET nome = $1, idade = $2, email = $3 WHERE id = $4 RETURNING *',
       [nome, idade, email, id]
       
)

if (resultado.rows.length === 0) {
    return res.status(404).json({
        erro: 'Usuário não encontrado'
     })

    } 
    
    res.status(200).json(resultado.rows[0])

} catch (error) {

    console.error(error)
    res.status(500).json({
        erro: 'Erro ao atualizar usuário'
    })
}

})

app.delete('/usuarios/:id', async (req, res) => {
    try {
        const { id } = req.params

        const resultado = await pool.query(
            'DELETE FROM usuarios WHERE id = $1 RETURNING *',
            [id]
        )

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                erro: 'Usuário não encontrado'
            })
        }

        res.json({
            mensagem: 'Usuário excluído com sucesso',
            usuario: resultado.rows[0]
        })

    } catch (erro) {
        console.error(erro)
        res.status(500).json({
            erro: 'Erro ao excluir usuário'
        })
    }
})



app.listen(3000, () => {
    console.log('API rodando na porta 3000')
})

pool.query('SELECT NOW()')
    .then(() => {
        console.log('PostgreSQL conectado com sucesso!')
    })
    .catch((error) => {
        console.error('Erro ao conectar ao PostgreSQL:', error)
    })



/*Criar nossa API de Usuarios

- Criar um usuario
- Lista todos os usuarios
- Editar um usuarios
- Deletar um usuarios 
-node --watch server.js
-cd "C:\Users\Willian\OneDrive\Desktop\API"
*/