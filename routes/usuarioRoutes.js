import express from 'express'

import {
    criarUsuario,
    listarUsuarios,
    buscarUsuarioPorId,
    atualizarUsuario,
    deletarUsuario
} from '../controllers/usuarioController.js'

const router = express.Router()

router.post('/usuarios', criarUsuario)

router.get('/usuarios', listarUsuarios)

router.get('/usuarios/:id', buscarUsuarioPorId)

router.put('/usuarios/:id', atualizarUsuario)

router.delete('/usuarios/:id', deletarUsuario)

export default router