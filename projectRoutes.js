const express = require( 'express' );
const router = express.Router();

// استيراد الـ Controller
const {
  createProject,
  getProjects,
  getProjectById,
  fundProject,
  updateMilestone,
  deleteProject
} = require( '../controllers/projectContoller' );

// استيراد الـ Validator والـ Schemas
const validator = require( '../middlewares/validator' );
const {
  createProjectSchema,
  updateMilestoneSchema,
  fundProjectSchema // <-- استيراد السكيما الجديدة
} = require( '../validation/projectSchema' );

// افترضنا وجود Middleware للتحقق من التوكن (JWT)
// يجب أن يكون لديك ملف باسم authMiddleware يحمي المسارات الخاصة
const  protect  = require( '../middlewares/authMiddleware' );

/**
 * المسارات الخاصة بالمشاريع
 * الأساس: /api/projects
 */

// 1. جلب جميع المشاريع (عام)
router.get( '/', getProjects );

// 2. جلب تفاصيل مشروع معين (عام)
router.get( '/:id', getProjectById );

// 3. إنشاء مشروع جديد (خاص - يحتاج تسجيل دخول + فحص بيانات)
router.post( '/', protect, validator( createProjectSchema ), createProject );

// 4. تحديث مرحلة معينة في المشروع (خاص بالمالك - يحتاج فحص بيانات)
router.put( '/:id', protect, validator( updateMilestoneSchema ), updateMilestone );

// 5. تمويل مشروع (خاص - يحتاج تسجيل دخول + فحص بيانات)
router.put( '/:id', protect, validator( fundProjectSchema ), fundProject );

// 6. حذف مشروع (خاص بالمالك)
router.delete( '/:id', protect, deleteProject );

module.exports = router;

