"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
// Cargar variables de entorno
dotenv_1.default.config();
const app = (0, express_1.default)();
// Middlewares
app.use((0, cors_1.default)({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true }));
// Logging de requests
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});
// Rutas
app.use('/api/auth', user_routes_1.default);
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
// Manejo de errores global - ESTE SERÁ NUESTRO MANEJADOR 404 TAMBIÉN
app.use((error, req, res, next) => {
    // Si no es un error, significa que es una ruta no encontrada
    if (!(error instanceof Error)) {
        return res.status(404).json({
            success: false,
            message: `Ruta no encontrada: ${req.method} ${req.originalUrl}`
        });
    }
    console.error('Error global:', error);
    // Verificar si es un error de Prisma
    const prismaError = error;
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
exports.default = app;
//# sourceMappingURL=app.js.map