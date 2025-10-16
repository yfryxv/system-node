const express = require('express');
const router = express.Router();
const pool = require('../db');
const { Parser } = require('json2csv');

// Reporte HTML con Bootstrap
router.get('/report-productos', async (req, res) => {
  try {
    const [productos] = await pool.query(`
      SELECT 
        codigo, 
        nombre, 
        precio, 
        cantidad, 
        stock, 
        fecha_entrega, 
        fecha_caducidad, 
        nombretienda, 
        nombrevendedor,
        created_at
      FROM productos 
      ORDER BY created_at DESC
    `);

    let html = `
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Reporte de Productos - Producción de Ventas</title>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
      <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
      <style>
        .table-responsive {
          max-height: 600px;
          overflow-y: auto;
        }
        .header-section {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 2rem 0;
          margin-bottom: 2rem;
        }
        .stats-card {
          background: white;
          border-radius: 10px;
          padding: 1.5rem;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          margin-bottom: 1rem;
        }
        .table th {
          background-color: #f8f9fa;
          border-top: none;
          font-weight: 600;
          color: #495057;
        }
        .btn-export {
          background: linear-gradient(45deg, #28a745, #20c997);
          border: none;
          border-radius: 25px;
          padding: 10px 30px;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        .btn-export:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(40, 167, 69, 0.3);
        }
        .price-cell {
          font-weight: 600;
          color: #28a745;
        }
        .stock-low {
          color: #dc3545;
          font-weight: 600;
        }
        .stock-ok {
          color: #28a745;
          font-weight: 600;
        }
      </style>
    </head>
    <body class="bg-light">
      <div class="header-section">
        <div class="container">
          <div class="row align-items-center">
            <div class="col-md-8">
              <h1 class="mb-0"><i class="fas fa-chart-line me-3"></i>Reporte de Productos</h1>
              <p class="mb-0 mt-2">Sistema de Producción de Ventas</p>
            </div>
            <div class="col-md-4 text-end">
              <a href="/report-productos/csv" class="btn btn-light btn-lg">
                <i class="fas fa-download me-2"></i>Exportar CSV
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="container">
        <!-- Estadísticas -->
        <div class="row mb-4">
          <div class="col-md-3">
            <div class="stats-card text-center">
              <h3 class="text-primary mb-1">${productos.length}</h3>
              <p class="mb-0 text-muted">Total Productos</p>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stats-card text-center">
              <h3 class="text-success mb-1">$${productos.reduce((sum, p) => sum + parseFloat(p.precio), 0).toFixed(2)}</h3>
              <p class="mb-0 text-muted">Valor Total</p>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stats-card text-center">
              <h3 class="text-warning mb-1">${productos.reduce((sum, p) => sum + p.stock, 0)}</h3>
              <p class="mb-0 text-muted">Stock Total</p>
            </div>
          </div>
          <div class="col-md-3">
            <div class="stats-card text-center">
              <h3 class="text-info mb-1">${new Set(productos.map(p => p.nombretienda)).size}</h3>
              <p class="mb-0 text-muted">Tiendas</p>
            </div>
          </div>
        </div>

        <!-- Tabla de productos -->
        <div class="card shadow">
          <div class="card-header bg-white">
            <h5 class="mb-0"><i class="fas fa-list me-2"></i>Listado de Productos</h5>
          </div>
          <div class="card-body p-0">
            <div class="table-responsive">
              <table class="table table-hover mb-0">
                <thead>
                  <tr>
                    <th><i class="fas fa-barcode me-1"></i>Código</th>
                    <th><i class="fas fa-box me-1"></i>Nombre</th>
                    <th><i class="fas fa-dollar-sign me-1"></i>Precio</th>
                    <th><i class="fas fa-cubes me-1"></i>Cantidad</th>
                    <th><i class="fas fa-warehouse me-1"></i>Stock</th>
                    <th><i class="fas fa-truck me-1"></i>Fecha Entrega</th>
                    <th><i class="fas fa-calendar-times me-1"></i>Fecha Caducidad</th>
                    <th><i class="fas fa-store me-1"></i>Tienda</th>
                    <th><i class="fas fa-user me-1"></i>Vendedor</th>
                    <th><i class="fas fa-clock me-1"></i>Fecha Registro</th>
                  </tr>
                </thead>
                <tbody>
    `;

    productos.forEach(p => {
      const stockClass = p.stock < 10 ? 'stock-low' : 'stock-ok';
      const fechaEntrega = p.fecha_entrega ? new Date(p.fecha_entrega).toLocaleDateString('es-ES') : 'N/A';
      const fechaCaducidad = p.fecha_caducidad ? new Date(p.fecha_caducidad).toLocaleDateString('es-ES') : 'N/A';
      const fechaRegistro = new Date(p.created_at).toLocaleDateString('es-ES');
      
      html += `
        <tr>
          <td><span class="badge bg-primary">${p.codigo}</span></td>
          <td>${p.nombre}</td>
          <td class="price-cell">$${parseFloat(p.precio).toFixed(2)}</td>
          <td>${p.cantidad}</td>
          <td class="${stockClass}">${p.stock}</td>
          <td>${fechaEntrega}</td>
          <td>${fechaCaducidad}</td>
          <td><span class="badge bg-info">${p.nombretienda}</span></td>
          <td>${p.nombrevendedor}</td>
          <td>${fechaRegistro}</td>
        </tr>
      `;
    });

    html += `
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="text-center mt-4">
          <a href="/report-productos/csv" class="btn btn-export btn-lg">
            <i class="fas fa-file-csv me-2"></i>Descargar Reporte CSV
          </a>
        </div>
      </div>

      <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
    </body>
    </html>
    `;

    res.send(html);
  } catch (err) {
    console.error(err);
    res.status(500).send(`
      <div class="container mt-5">
        <div class="alert alert-danger">
          <h4>Error generando el reporte</h4>
          <p>${err.message}</p>
        </div>
      </div>
    `);
  }
});

// Reporte CSV
router.get('/report-productos/csv', async (req, res) => {
  try {
    const [productos] = await pool.query(`
      SELECT 
        codigo, 
        nombre, 
        precio, 
        cantidad, 
        stock, 
        fecha_entrega, 
        fecha_caducidad, 
        nombretienda, 
        nombrevendedor,
        created_at as fecha_registro
      FROM productos 
      ORDER BY created_at DESC
    `);

    // Configurar campos para CSV
    const fields = [
      { label: 'Código', value: 'codigo' },
      { label: 'Nombre', value: 'nombre' },
      { label: 'Precio', value: 'precio' },
      { label: 'Cantidad', value: 'cantidad' },
      { label: 'Stock', value: 'stock' },
      { label: 'Fecha Entrega', value: 'fecha_entrega' },
      { label: 'Fecha Caducidad', value: 'fecha_caducidad' },
      { label: 'Nombre Tienda', value: 'nombretienda' },
      { label: 'Nombre Vendedor', value: 'nombrevendedor' },
      { label: 'Fecha Registro', value: 'fecha_registro' }
    ];

    const parser = new Parser({ fields });
    const csv = parser.parse(productos);
    
    const timestamp = new Date().toISOString().split('T')[0];
    const filename = `reporte_productos_${timestamp}.csv`;
    
    res.header('Content-Type', 'text/csv; charset=utf-8');
    res.header('Content-Disposition', `attachment; filename="${filename}"`);
    res.send('\ufeff' + csv); // BOM para UTF-8
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error generando CSV' });
  }
});

module.exports = router;
