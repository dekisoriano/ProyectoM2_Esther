import { Router } from 'express';
import { 
    getPosts,
    getPost,
    getPostsByAuthor,
    createPost,
    updatePost,
    deletePost
} from '../controllers/posts.controller.js';

const router = Router();

router.get('/', getPosts);
router.get('/author/:authorId', getPostsByAuthor);
router.get('/:id', getPost)
router.post('/', createPost);
router.put('/:id', updatePost)
router.delete('/:id', deletePost);
export default router;