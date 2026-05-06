//================================
// diseñar las rutas con express
//================================

import { Router } from "express";
import sociosRoutes from "./socios.routes.js";


//invocar las herramientas que nos provee router, y las guarda en el objeto router
const router = Router()

//directorio de todas las rutas
//contruir la ruta: http://localhost:3000/api/socios
router.use('/socios',sociosRoutes)


export default router;