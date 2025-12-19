import { Router } from 'express';
import categoryRoutes from './categoryRoutes';
import productRoutes from './productRoutes';
import transactionRoutes from './transactionRoutes';
import analyticsRoutes from './analyticsRoutes';

const router = Router();

router.use('/categories', categoryRoutes);
router.use('/products', productRoutes);
router.use('/transactions', transactionRoutes);
router.use('/analytics', analyticsRoutes);

export default router;
