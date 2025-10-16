import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import userRoutes from './routes/user.routes';

// Cargar variables de entorno
dotenv.config();

const app = express();

// Middlewares
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Logging de requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Rutas
app.use('/api/auth', userRoutes);

// Ruta de salud
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'TallerApp API está funcionando correctamente',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Ruta principal
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Bienvenido a TallerApp Backend API',
    version: '1.0.0',
    documentation: '/api/docs'
  });
});

// **ELIMINADO: El manejo de rutas no encontradas problemático**

// Interface para errores de Prisma
interface PrismaError extends Error {
  code?: string;
}

// Manejo de errores global - ESTE SERÁ NUESTRO MANEJADOR 404 TAMBIÉN
app.use((error: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
  // Si no es un error, significa que es una ruta no encontrada
  if (!(error instanceof Error)) {
    return res.status(404).json({
      success: false,
      message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`
    });
  }
  
  console.error('Error global:', error);
  
  // Verificar si es un error de Prisma
  const prismaError = error as PrismaError;
  if (prismaError.code && prismaError.code.startsWith('P')) {
    return res.status(400).json({
      success: false,
      message: 'Error en la base de datos'
    });
  }

  // Manejar errores genéricos
  res.status(500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' 
      ? 'Error interno del servidor' 
      : error.message || 'Error desconocido'
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('='.repeat(50));
  console.log('🚀 TallerApp Backend iniciado correctamente');
  console.log('='.repeat(50));
  console.log(`📊 Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🌐 Servidor: http://localhost:${PORT}`);
  console.log(`📚 API Health: http://localhost:${PORT}/api/health`);
  console.log(`🔐 Auth Routes: http://localhost:${PORT}/api/auth`);
  console.log('='.repeat(50));
});

export default app;