import {Router} from 'express'
import {getSocios,getSocioById,createSocio,updateSocio,deleteSocio} from '../controllers/socio.controllers.js'

const router = Router()

//contruir la ruta: http://localhost:3000/api/usuarios
router.get('/', getSocios)
router.get('/:id', getSocioById)
router.post('/', createSocio)
router.put('/:id', updateSocio)
router.delete('/:id', deleteSocio)

export default router