
import express from 'express'
import pool from './db.js'
import usuarioRoutes from './routes/usuarioRoutes.js'

const app = express()

app.use(express.json())
app.use(usuarioRoutes)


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
 -node server.js
-cd "C:\Users\Willian\OneDrive\Desktop\API"
*/