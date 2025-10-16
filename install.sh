#!/bin/bash

echo "========================================"
echo "   INSTALADOR AUTOMATICO DEL PROYECTO"
echo "========================================"
echo

echo "[1/4] Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado"
    echo "💡 Instala Node.js desde: https://nodejs.org/"
    echo "💡 O usa: curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash - && sudo apt-get install -y nodejs"
    exit 1
fi
echo "✅ Node.js encontrado: $(node --version)"

echo
echo "[2/4] Instalando dependencias..."
npm install
if [ $? -ne 0 ]; then
    echo "❌ Error instalando dependencias"
    exit 1
fi
echo "✅ Dependencias instaladas"

echo
echo "[3/4] Verificando MySQL..."
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL no está instalado"
    echo "💡 Instala MySQL:"
    echo "   - Ubuntu/Debian: sudo apt install mysql-server"
    echo "   - CentOS/RHEL: sudo yum install mysql-server"
    echo "   - macOS: brew install mysql"
    exit 1
fi

# Verificar si MySQL está ejecutándose
if ! pgrep -x "mysqld" > /dev/null; then
    echo "⚠️  MySQL no está ejecutándose"
    echo "💡 Inicia MySQL:"
    echo "   - Linux: sudo systemctl start mysql"
    echo "   - macOS: brew services start mysql"
    echo
    read -p "¿Quieres intentar iniciar MySQL automáticamente? (y/n): " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        sudo systemctl start mysql 2>/dev/null || brew services start mysql 2>/dev/null
    fi
fi
echo "✅ MySQL verificado"

echo
echo "[4/4] Configurando base de datos..."
npm run setup-db
if [ $? -ne 0 ]; then
    echo "❌ Error configurando base de datos"
    echo "💡 Verifica que MySQL esté ejecutándose y las credenciales en config.env"
    exit 1
fi

echo
echo "========================================"
echo "   ¡INSTALACIÓN COMPLETADA!"
echo "========================================"
echo
echo "🚀 Para iniciar el servidor ejecuta:"
echo "   npm start"
echo
echo "🌐 Luego ve a: http://localhost:3000"
echo
echo "📋 Usuarios de prueba:"
echo "   - juanperez / 123456"
echo "   - maria_gomez / abcdef"
echo "   - carlos89 / pass1234"
echo
