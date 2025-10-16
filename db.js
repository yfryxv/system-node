const mysql = require('mysql2/promise');

// Configuración de la base de datos con manejo de errores
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '150405',
  database: process.env.DB_NAME || 'login_app',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 60000,
  timeout: 60000,
  reconnect: true
};

// Crear el pool de conexiones
const pool = mysql.createPool(dbConfig);

// Función para verificar la conexión
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Conexión a la base de datos establecida');
    connection.release();
    return true;
  } catch (error) {
    console.error('❌ Error de conexión a la base de datos:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 MySQL no está ejecutándose. Soluciones:');
      console.log('   - Windows: Inicia XAMPP/WAMP o MySQL Service');
      console.log('   - Linux: sudo systemctl start mysql');
      console.log('   - macOS: brew services start mysql');
    } else if (error.code === 'ER_BAD_DB_ERROR') {
      console.log('\n💡 La base de datos no existe. Ejecuta: npm run setup-db');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('\n💡 Error de credenciales. Verifica config.env');
    }
    
    return false;
  }
}

// Verificar conexión al cargar el módulo
testConnection();

// Manejar errores de conexión
pool.on('connection', function (connection) {
  console.log('🔗 Nueva conexión establecida como id ' + connection.threadId);
});

pool.on('error', function(err) {
  console.error('❌ Error en el pool de conexiones:', err.message);
  if(err.code === 'PROTOCOL_CONNECTION_LOST') {
    console.log('🔄 Reintentando conexión...');
  }
});

module.exports = pool;
