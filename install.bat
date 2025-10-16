@echo off
echo ========================================
echo    INSTALADOR AUTOMATICO DEL PROYECTO
echo ========================================
echo.

echo [1/4] Verificando Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js no esta instalado
    echo 💡 Descarga Node.js desde: https://nodejs.org/
    pause
    exit /b 1
)
echo ✅ Node.js encontrado

echo.
echo [2/4] Instalando dependencias...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Error instalando dependencias
    pause
    exit /b 1
)
echo ✅ Dependencias instaladas

echo.
echo [3/4] Verificando MySQL...
echo 💡 Asegurate de que MySQL este ejecutandose
echo 💡 En Windows: Inicia XAMPP/WAMP o MySQL Service
echo.

echo [4/4] Configurando base de datos...
call npm run setup-db
if %errorlevel% neq 0 (
    echo ❌ Error configurando base de datos
    echo 💡 Verifica que MySQL este ejecutandose
    pause
    exit /b 1
)

echo.
echo ========================================
echo    ¡INSTALACION COMPLETADA!
echo ========================================
echo.
echo 🚀 Para iniciar el servidor ejecuta:
echo    npm start
echo.
echo 🌐 Luego ve a: http://localhost:3000
echo.
echo 📋 Usuarios de prueba:
echo    - juanperez / 123456
echo    - maria_gomez / abcdef
echo    - carlos89 / pass1234
echo.
pause
