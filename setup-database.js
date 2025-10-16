const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

// Configuración de la base de datos
const config = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '150405',
  multipleStatements: true
};

async function setupDatabase() {
  let connection;
  
  try {
    console.log('🚀 Iniciando configuración de la base de datos...');
    
    // Conectar a MySQL
    connection = await mysql.createConnection(config);
    console.log('✅ Conectado a MySQL');
    
    // Leer el script SQL
    const sqlScript = fs.readFileSync(path.join(__dirname, 'script_mysql.sql'), 'utf8');
    
    // Dividir el script en declaraciones individuales
    const statements = sqlScript
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));
    
    // Ejecutar cada declaración por separado
    console.log('📝 Ejecutando script de inicialización...');
    for (const statement of statements) {
      if (statement.trim()) {
        try {
          // Usar query para declaraciones DDL (CREATE, USE, etc.)
          if (statement.toUpperCase().includes('CREATE') || 
              statement.toUpperCase().includes('USE') || 
              statement.toUpperCase().includes('INSERT') ||
              statement.toUpperCase().includes('GRANT') ||
              statement.toUpperCase().includes('FLUSH')) {
            await connection.query(statement);
          } else {
            await connection.execute(statement);
          }
        } catch (error) {
          // Si falla con query, intentar con execute
          if (error.message.includes('prepared statement')) {
            await connection.query(statement);
          } else {
            throw error;
          }
        }
      }
    }
    console.log('✅ Base de datos y tablas creadas exitosamente');
    
    // Verificar que las tablas se crearon
    const [tables] = await connection.execute('SHOW TABLES');
    console.log('📊 Tablas creadas:', tables.map(t => Object.values(t)[0]));
    
    // Verificar productos insertados
    const [productos] = await connection.execute('SELECT COUNT(*) as total FROM productos');
    console.log(`📦 Productos insertados: ${productos[0].total}`);
    
    // Verificar usuarios insertados
    const [usuarios] = await connection.execute('SELECT COUNT(*) as total FROM users');
    console.log(`👥 Usuarios insertados: ${usuarios[0].total}`);
    
    console.log('\n🎉 ¡Configuración completada exitosamente!');
    console.log('📋 Usuarios de prueba disponibles:');
    console.log('   - juanperez / 123456');
    console.log('   - maria_gomez / abcdef');
    console.log('   - carlos89 / pass1234');
    console.log('\n🌐 Puedes iniciar el servidor con: npm start');
    
  } catch (error) {
    console.error('❌ Error durante la configuración:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Soluciones posibles:');
      console.log('   1. Verifica que MySQL esté ejecutándose');
      console.log('   2. Verifica las credenciales en config.env');
      console.log('   3. En Windows: Inicia MySQL desde XAMPP/WAMP');
      console.log('   4. En Linux: sudo systemctl start mysql');
      console.log('   5. En macOS: brew services start mysql');
    } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
      console.log('\n💡 Error de acceso:');
      console.log('   1. Verifica usuario y contraseña en config.env');
      console.log('   2. Intenta con usuario root sin contraseña');
      console.log('   3. O crea un usuario específico para la aplicación');
    }
    
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Ejecutar si se llama directamente
if (require.main === module) {
  setupDatabase();
}

module.exports = setupDatabase;
