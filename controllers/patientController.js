// patientController.js

import Patient from "../models/Patient.js";

/**
 * Crear paciente
 */
export const createPatient = async (req, res) => {
  try {
    const patient = new Patient(req.body);

    const savedPatient = await patient.save();

    res.status(201).json(savedPatient);
  } catch (error) {
    res.status(400).json({
      message: "Error creando paciente",
      error: error.message
    });
  }
};

/**
 * Obtener todos los pacientes
 */
export const getPatients = async (req, res) => {
  try {
    const patients = await Patient.find();

    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({
      message: "Error obteniendo pacientes",
      error: error.message
    });
  }
};

/**
 * Obtener paciente por ID
 */
export const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({
        message: "Paciente no encontrado"
      });
    }

    res.status(200).json(patient);
  } catch (error) {
    res.status(400).json({
      message: "ID inválido",
      error: error.message
    });
  }
};

/**
 * Actualizar paciente
 */
export const updatePatient = async (req, res) => {
  try {
    const updatedPatient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedPatient) {
      return res.status(404).json({
        message: "Paciente no encontrado"
      });
    }

    res.status(200).json(updatedPatient);
  } catch (error) {
    res.status(400).json({
      message: "Error actualizando paciente",
      error: error.message
    });
  }
};

/**
 * Eliminar paciente
 */
export const deletePatient = async (req, res) => {
  try {
    const deleted = await Patient.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({
        message: "Paciente no encontrado"
      });
    }

    res.status(200).json({
      message: "Paciente eliminado correctamente"
    });
  } catch (error) {
    res.status(400).json({
      message: "Error eliminando paciente",
      error: error.message
    });
  }
};