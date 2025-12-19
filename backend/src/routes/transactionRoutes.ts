import { Router } from 'express';
import {
  getTransactions,
  getProductTransactions,
  createTransaction,
  getTransactionStats,
} from '../controllers/transactionController';

const router = Router();

router.get('/', getTransactions);
router.get('/stats', getTransactionStats);
router.get('/product/:productId', getProductTransactions);
router.post('/', createTransaction);

export default router;
