import express from 'express';
import upload from '../utils/multer.js';
import protect from '../middlewares/auth.js';
import { createProduct, getProducts, getProductById,buyProduct,deleteProduct} from '../controllers/adController.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
// router.post('/', protect, upload.single('image'), createProduct);

// router.post('/',createProduct);
router.post('/',protect, upload.array('images', 5), createProduct);
router.post('/:id/buy', protect, buyProduct);
router.delete('/:id', protect, deleteProduct);


export default router;
