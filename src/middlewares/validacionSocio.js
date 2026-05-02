import { body } from "express-validator";
import resultadoValidacion from "./resultadoValidacion.js";
import Socio from "../models/socio.model.js";

const validacionSocio = [
  body("nombre")
    .notEmpty()
    .withMessage("El nombre de socio es un dato obligatorio")
    .isLength({
      min: 3,
      max: 50,
    })
    .withMessage("El nombre de socio debe tener entre 3 y 50 caracteres")
    .isString()
    .withMessage("El nombre de socio debe ser un texto"),

  body("email")
    .notEmpty()
    .withMessage("El email es un dato obligatorio")
    .isEmail()
    .withMessage(
      "El email debe tener un formato válido. Ej: email@dominio.extensión",
    )
    .matches(
      /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
    )
    .withMessage(
      "El email debe cumplir con el siguiente formato: email@dominio.extensión",
    )
    .custom(async (valor, { req }) => {
      // verificar que el email no este duplicado
      const socioExistente = await Socio.findOne({ email: valor });
      // Si el socio existe Y no es el mismo que estamos editando
      if (socioExistente && socioExistente._id.toString() !== req.params.id) {
        throw new Error("El email ya está en uso por otro socio");
      }
    }),
  body("telefono")
    .notEmpty()
    .withMessage("El teléfono del socio es un dato obligatorio")
    .isLength({
      min: 3,
      max: 20,
    })
    .withMessage("El teléfono del socio debe tener entre 3 y 20 caracteres")
    .isString()
    .withMessage("El teléfono del socio debe ser un texto"),

  // llama a resultadoValidacion.js par que muestre los errores en un array
  (req, res, next) => resultadoValidacion(req, res, next),
];

export default validacionSocio;
