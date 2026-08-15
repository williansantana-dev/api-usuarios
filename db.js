import pg from 'pg'

const{Pool} = pg

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'api_server',
    password: '5432',
    port: 5432,
});

export default pool