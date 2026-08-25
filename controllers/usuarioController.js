import pool from '../db.js'

export const criarUsuario = async (req, res) => {
    try {
        const { nome, idade, email } = req.body

        const resultado = await pool.query(
            'INSERT INTO usuarios (nome, idade, email) VALUES ($1, $2, $3) RETURNING *',
            [nome, idade, email]
        )

        res.status(201).json(resultado.rows[0])

    } catch (error) {
        console.error(error)

        res.status(500).json({
            erro: 'Erro ao criar usuário'
        })
    }
}


export const listarUsuarios = async (req, res) => {
    try {
        const resultado = await pool.query(
            'SELECT * FROM usuarios ORDER BY id'
        )

        res.status(200).json(resultado.rows)

    } catch (error) {
        console.error(error)

        res.status(500).json({
            erro: 'Erro ao buscar usuários'
        })
    }
}


export const buscarUsuarioPorId = async (req, res) => {
    try {
        const { id } = req.params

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

        res.status(500).json({
            erro: 'Erro ao buscar usuário'
        })
    }
}


export const atualizarUsuario = async (req, res) => {
    try {
        const { id } = req.params
        const { nome, idade, email } = req.body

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
}


export const deletarUsuario = async (req, res) => {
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

        res.status(200).json({
            mensagem: 'Usuário excluído com sucesso',
            usuario: resultado.rows[0]
        })

    } catch (error) {
        console.error(error)

        res.status(500).json({
            erro: 'Erro ao excluir usuário'
        })
    }
}