import {Router} from 'express'
import validacionSocio from '../middlewares/validacionSocio.js'
import {getSocios,getSocioById,createSocio,updateSocio,deleteSocio} from '../controllers/socio.controllers.js'

const router = Router()

//contruir la ruta: http://localhost:3000/api/usuarios
router.get('/', getSocios)
router.get('/:id', getSocioById)
router.post('/', validacionSocio, createSocio)
router.put('/:id', validacionSocio,updateSocio)
router.delete('/:id', deleteSocio)

export default router