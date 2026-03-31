const express = require( 'express' );
const router = express.Router();

// استيراد الـ Controller
const {
  getUserProfile,
  topUpWallet,
  getWalletStats
} = require( '../controllers/userContoller' );

// استيراد fundProject لاستخدامه هنا أيضاً
const { fundProject } = require( '../controllers/projectContoller' );

// استيراد الـ Validator والـ Schemas
const validator = require( '../middlewares/validator' );
const { topUpSchema, investSchema } = require( '../validation/walletSchema' );


// استيراد الـ Middleware الخاص بالحماية (JWT Auth)
// ملاحظة: تأكد من إنشاء هذا الملف في مسار middlewares/authMiddleware.js
const  protect  = require( '../middlewares/authMiddleware' );

/**
 * المسارات الخاصة بالمستخدم (Base: /api/users)
 * جميع هذه المسارات تتطلب تسجيل دخول (protect)
 */

// 1. جلب الملف الشخصي الكامل للمستخدم
// GET /api/users/profile
router.get( '/profile', protect, getUserProfile );

// 2. شحن رصيد المحفظة
// POST /api/users/wallet/topup
// نستخدم الـ validator هنا للتأكد من أن المبلغ (amount) رقم صحيح وموجود
router.post( '/wallet/topup', protect, validator( topUpSchema ), topUpWallet );

// 3. إلاستثمار في مشروع معين
// تم توجيهه إلى fundProject لتوحيد المنطق (يأخذ projectId من البودي بفضل التعديل)
router.post( '/invest', protect, validator( investSchema ), fundProject );


// 4. جلب إحصائيات المحفظة فقط (للوحة التحكم)
// GET /api/users/wallet/stats
router.get( '/wallet/stats', protect, getWalletStats );

module.exports = router;