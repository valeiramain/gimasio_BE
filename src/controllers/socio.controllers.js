import Socio from "../models/socio.model.js";

// POST - crear socio
export const createSocio = async (req, res) => {
  try {
    const nuevoSocio = new Socio(req.body);
    await nuevoSocio.save();
    res.status(201).json({ mensaje: "Socio creado correctamente" });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ mensaje: "Error! El email ya está registrado" });
    }
    res
      .status(500)
      .json({ mensaje: "Error al crear un socio", error: error.message });
  }
};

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
export const getSocioById = async (req, res) => {
  try {
    const socio = await Socio.findById(req.params.id);
    if (!socio) {
      return res.status(404).json({ mensaje: "Socio no encontrado" });
    }
    res.status(200).json(socio);
  } catch (error) {
    res.status(500).json({
      mensaje: "Error al obtener el socio por ID",
      error: error.message,
    });
  }
};

// PUT - actualizar los datos de un socio
export const updateSocio = async (req, res) => {
  try {
    const socioBuscado = await Socio.findById(req.params.id);
    if (!socioBuscado) {
      return res
        .status(404)
        .json({ mensaje: "Error! ID de Socio no encontrado" });
    }

    //aqui queremos editar el socio
    await Socio.updateOne({ _id: req.params.id }, req.body);
    res.status(200).json({ mensaje: "El Socio fue actualizado correctamente" });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ mensaje: "El email ya está registrado para otro usuario" });
    }
    res
      .status(500)
      .json({ mensaje: "Error al actualizar el socio", error: error.message });
  }
};

// DELETE - eliminar socio
export const deleteSocio = async (req, res) => {
  try {
    const socioEliminado = await Socio.findByIdAndDelete(req.params.id);
    if (!socioEliminado) {
      return res.status(404).json({ mensaje: "Socio no encontrado" });
    }
    res.status(200).json({ mensaje: "Socio eliminado correctamente" });
  } catch (error) {
    res
      .status(500)
      .json({ mensaje: "No se pudo eliminar el socio", error: error.message });
  }
};
