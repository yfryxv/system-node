# 🚀 Sistema de Login con Reportes de Productos

Sistema web completo con autenticación de usuarios, reportes de productos y exportación CSV.

## ⚡ Instalación Rápida

### Opción 1: Instalación Automática (Recomendada)

**Windows:**
```bash
# Doble clic en install.bat
# O desde la terminal:
install.bat
```

**Linux/macOS:**
```bash
./install.sh
```

### Opción 2: Instalación Manual

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar base de datos
npm run setup-db

# 3. Iniciar servidor
npm start
```

## 🎯 Uso Inmediato

1. **Iniciar el servidor:**
   ```bash
   npm start
   ```

2. **Abrir en el navegador:**
   ```
   http://localhost:3000
   ```

3. **Usar usuarios de prueba:**
   - **juanperez** / 123456
   - **maria_gomez** / abcdef
   - **carlos89** / pass1234

## 📊 Funcionalidades

### 🔐 Autenticación
- Login de usuarios
- Registro de nuevos usuarios
- Sesiones seguras

### 📈 Reportes
- **Reporte de Productos**: `http://localhost:3000/report-productos`
- **Reporte de Clientes**: `http://localhost:3000/report-clientes`
- **Exportación CSV**: Botones de descarga en cada reporte

### 🗄️ Base de Datos
- **50 productos** de prueba con datos realistas
- **3 usuarios** de prueba
- **3 tiendas** diferentes
- **3 vendedores** asignados

## 🛠️ Configuración

### Variables de Entorno (config.env)
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=login_app
PORT=3000
```

### Scripts Disponibles
```bash
npm start          # Iniciar servidor
npm run dev        # Modo desarrollo con nodemon
npm run setup-db   # Configurar base de datos
npm run setup      # Instalación completa
```

## 🗂️ Estructura del Proyecto

```
login-nodejs/
├── app.js                 # Servidor principal
├── db.js                  # Configuración de base de datos
├── setup-database.js      # Script de inicialización
├── config.env             # Variables de entorno
├── install.bat            # Instalador Windows
├── install.sh             # Instalador Linux/macOS
├── public/                # Archivos estáticos
│   ├── login.html
│   ├── register.html
│   └── dashboard.html
├── routes/                # Rutas de la aplicación
│   ├── auth.js
│   ├── report_clientes.js
│   └── report_productos.js
├── user_model/            # Modelos de datos
│   └── user.js
└── product_model/
    └── product.js
```

## 🌐 URLs del Sistema

| URL | Descripción |
|-----|-------------|
| `/login.html` | Página de login |
| `/register.html` | Página de registro |
| `/dashboard.html` | Panel principal |
| `/report-productos` | Reporte de productos |
| `/report-productos/csv` | Descargar CSV productos |
| `/report-clientes` | Reporte de clientes |
| `/report-clientes/csv` | Descargar CSV clientes |

## 🔧 Solución de Problemas

### Error: "MySQL no está ejecutándose"
**Windows:**
- Inicia XAMPP/WAMP
- O inicia MySQL Service desde Servicios

**Linux:**
```bash
sudo systemctl start mysql
```

**macOS:**
```bash
brew services start mysql
```

### Error: "Base de datos no existe"
```bash
npm run setup-db
```

### Error: "Puerto 3000 ocupado"
Cambia el puerto en `config.env`:
```env
PORT=3001
```

### Error de credenciales MySQL
Edita `config.env` con tus credenciales:
```env
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
```

## 📋 Requisitos del Sistema

- **Node.js** 14.0.0 o superior
- **MySQL** 5.7 o superior
- **Navegador web** moderno

## 🎨 Características Técnicas

- **Backend**: Node.js + Express
- **Base de datos**: MySQL
- **Frontend**: HTML5 + Bootstrap 5
- **Autenticación**: bcryptjs + express-session
- **Exportación**: json2csv
- **Responsive**: Compatible con móviles

## 📞 Soporte

Si encuentras algún problema:

1. Verifica que MySQL esté ejecutándose
2. Revisa las credenciales en `config.env`
3. Ejecuta `npm run setup-db` para reinicializar
4. Revisa los logs en la consola

---

**¡Listo para usar! 🎉**
