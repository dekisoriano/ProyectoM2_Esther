
import * as authorsService from '../services/authors.service.js';

export async function getAuthors(req, res) {
  try {
    const authors = await authorsService.getAllAuthors();

    return res.status(200).json(authors);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Error al obtener los autores'
    });
  }
}

export async function getAuthor(req, res) {
  try {
    const { id } = req.params;
    const numericId = Number(id);

    if (
      !Number.isInteger(numericId) ||
      numericId <= 0 ||
      numericId > 2147483647
    ) {
      return res.status(400).json({
        message: 'ID inválido'
      });
    }

    const author = await authorsService.getAuthorById(numericId);

    if (!author) {
      return res.status(404).json({
        message: 'Autor no encontrado'
      });
    }

    return res.status(200).json(author);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Error al obtener el autor'
    });
  }
}

export async function createAuthor(req, res) {
  try {
    const { name, email, bio } = req.body ?? {};

    if (
      typeof name !== 'string' ||
      !name.trim() ||
      typeof email !== 'string' ||
      !email.trim()
    ) {
      return res.status(400).json({
        message: 'El nombre y el correo son obligatorios'
      });
    }

    if (
      name.trim().length > 100 ||
      email.trim().length > 255 ||
      (bio != null && typeof bio !== 'string')
    ) {
      return res.status(400).json({
        message: 'Datos del autor inválidos'
      });
    }

    const author = await authorsService.createAuthor(
      name.trim(),
      email.trim(),
      bio ?? null
    );

    return res.status(201).json(author);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({
        message: 'El correo ya está registrado'
      });
    }

    console.error(error);

    return res.status(500).json({
      message: 'Error al crear el autor'
    });
  }
}


export async function updateAuthor(req, res) {
  try {
    const { id } = req.params;
    const numericId = Number(id);

    if (
      !Number.isInteger(numericId) ||
      numericId <= 0 ||
      numericId > 2147483647
    ) {
      return res.status(400).json({
        message: 'ID inválido'
      });
    }

    const { name, email, bio } = req.body ?? {};

    if (
      typeof name !== 'string' ||
      !name.trim() ||
      typeof email !== 'string' ||
      !email.trim()
    ) {
      return res.status(400).json({
        message: 'El nombre y el correo son obligatorios'
      });
    }

    if (
      name.trim().length > 100 ||
      email.trim().length > 255 ||
      (bio != null && typeof bio !== 'string')
    ) {
      return res.status(400).json({
        message: 'Datos del autor inválidos'
      });
    }

    const author = await authorsService.updateAuthor(
      numericId,
      name.trim(),
      email.trim(),
      bio ?? null
    );

    if (!author) {
      return res.status(404).json({
        message: 'Autor no encontrado'
      });
    }

    return res.status(200).json(author);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({
        message: 'El correo ya está registrado'
      });
    }

    console.error(error);

    return res.status(500).json({
      message: 'Error al actualizar el autor'
    });
  }
}

export async function deleteAuthor(req, res) {
  try {
    const { id } = req.params;
    const numericId = Number(id);

    if (
      !Number.isInteger(numericId) ||
      numericId <= 0 ||
      numericId > 2147483647
    ) {
      return res.status(400).json({
        message: 'ID inválido'
      });
    }

    const author = await authorsService.deleteAuthor(numericId);

    if (!author) {
      return res.status(404).json({
        message: 'Autor no encontrado'
      });
    }

    return res.status(204).send();
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Error al eliminar el autor'
    });
  }
}
