import { Router } from 'express';
import {
  getDashboardStats,
  getHealthScores,
  getCategoryStats,
  getProductPerformance,
  getInventoryTrends,
} from '../controllers/analyticsController';

const router = Router();

router.get('/dashboard', getDashboardStats);
router.get('/health-scores', getHealthScores);
router.get('/category-stats', getCategoryStats);
router.get('/product-performance', getProductPerformance);
router.get('/inventory-trends', getInventoryTrends);

export default router;
