
import * as postsService from '../services/posts.service.js';
import * as authorsService from '../services/authors.service.js';

export async function getPosts(req, res) {
  try {
    const posts = await postsService.getAllPosts();

    return res.status(200).json(posts);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Error al obtener las publicaciones'
    });
  }
}

export async function getPost(req, res) {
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

    const post = await postsService.getPostById(numericId);

    if (!post) {
      return res.status(404).json({
        message: 'Publicación no encontrada'
      });
    }

    return res.status(200).json(post);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Error al obtener la publicación'
    });
  }
}

export async function getPostsByAuthor(req, res) {
  try {
    const { authorId } = req.params;
    const numericId = Number(authorId);

    if (
      !Number.isInteger(numericId) ||
      numericId <= 0 ||
      numericId > 2147483647
    ) {
      return res.status(400).json({
        message: 'ID del autor inválido'
      });
    }

    const author = await authorsService.getAuthorById(numericId);

    if (!author) {
      return res.status(404).json({
        message: 'Autor no encontrado'
      });
    }

    const posts = await postsService.getPostsByAuthorId(numericId);

    return res.status(200).json(posts);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Error al obtener las publicaciones del autor'
    });
  }
}


export async function createPost(req, res) {
  try {
    const {
      author_id,
      title,
      content,
      published = false
    } = req.body ?? {};

    if (
      !Number.isInteger(author_id) ||
      author_id <= 0 ||
      author_id > 2147483647
    ) {
      return res.status(400).json({
        message: 'ID del autor inválido'
      });
    }

    if (
      typeof title !== 'string' ||
      !title.trim() ||
      typeof content !== 'string' ||
      !content.trim()
    ) {
      return res.status(400).json({
        message: 'El título y el contenido son obligatorios'
      });
    }

    if (
      title.trim().length > 200 ||
      typeof published !== 'boolean'
    ) {
      return res.status(400).json({
        message: 'Datos de la publicación inválidos'
      });
    }

    const author = await authorsService.getAuthorById(author_id);

    if (!author) {
      return res.status(404).json({
        message: 'Autor no encontrado'
      });
    }

    const post = await postsService.createPost(
      author_id,
      title.trim(),
      content.trim(),
      published
    );

    return res.status(201).json(post);
  } catch (error) {
    if (error.code === '23503') {
      return res.status(404).json({
        message: 'Autor no encontrado'
      });
    }

    console.error(error);

    return res.status(500).json({
      message: 'Error al crear la publicación'
    });
  }
}


export async function updatePost(req, res) {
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

    const {
      author_id,
      title,
      content,
      published = false
    } = req.body ?? {};

    if (
      !Number.isInteger(author_id) ||
      author_id <= 0 ||
      author_id > 2147483647
    ) {
      return res.status(400).json({
        message: 'ID del autor inválido'
      });
    }

    if (
      typeof title !== 'string' ||
      !title.trim() ||
      typeof content !== 'string' ||
      !content.trim()
    ) {
      return res.status(400).json({
        message: 'El título y el contenido son obligatorios'
      });
    }

    if (
      title.trim().length > 200 ||
      typeof published !== 'boolean'
    ) {
      return res.status(400).json({
        message: 'Datos de la publicación inválidos'
      });
    }

    const author = await authorsService.getAuthorById(author_id);

    if (!author) {
      return res.status(404).json({
        message: 'Autor no encontrado'
      });
    }

    const post = await postsService.updatePost(
      numericId,
      author_id,
      title.trim(),
      content.trim(),
      published
    );

    if (!post) {
      return res.status(404).json({
        message: 'Publicación no encontrada'
      });
    }

    return res.status(200).json(post);
  } catch (error) {
    if (error.code === '23503') {
      return res.status(404).json({
        message: 'Autor no encontrado'
      });
    }

    console.error(error);

    return res.status(500).json({
      message: 'Error al actualizar la publicación'
    });
  }
}


export async function deletePost(req, res) {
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

    const post = await postsService.deletePost(numericId);

    if (!post) {
      return res.status(404).json({
        message: 'Publicación no encontrada'
      });
    }

    return res.status(204).send();
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: 'Error al eliminar la publicación'
    });
  }
}
