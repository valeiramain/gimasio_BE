import Socio from "../models/socio.model.js";

// GET - listar todos los socios
export const getSocios = async (req, res) => {
  try {
    const socios = await Socio.find();
    if (socios.length === 0) {
      return res.status(404).json({ mensaje: "No hay socios registrados" });
    }
    res.status(200).json(socios);
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "Error al obtener los socios", error: error.message });
  }
};


// GET por ID - listar socio por ID
export const getSocioById = async (req,res) =>{
    try{
        const socio = await Socio.findById(req.params.id)
        if (!socio){
            return res.status(404).json({ mensaje: "Socio no encontrado" });
        }
        res.status(200).json(socio)
    }catch(error){
        res
      .status(500)
      .json({ mensaje: "Error al obtener el socio por ID", error: error.message });
    }
}