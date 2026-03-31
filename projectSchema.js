const Joi = require( 'joi' );

/**
 * سكيما إنشاء مشروع جديد (تستخدم في POST /api/projects)
 */
const createProjectSchema = Joi.object( {
  title: Joi.string().min( 2 ).max( 100 ).messages( {
    'string.empty': 'عنوان المشروع مطلوب',
    'string.min': 'العنوان قصير جداً'
  } ),

  type: Joi.string().valid( 'investment', 'charitable' ).required(),

  financialData: Joi.object( {
    targetBudget: Joi.number().positive(),
    minContribution: Joi.number().min( 0 ).default( 0 ),
    expectedROI: Joi.number().min( 0 ).default( 0 )
  } ),

  performance: Joi.object( {
    milestones: Joi.array().items(
      Joi.object( {
        title: Joi.string(),
        isCompleted: Joi.boolean().default( false ),
        proofImage: Joi.string().allow( '' ).optional()
      } )
    ).min( 1 )
  } )
} );

/**
 * سكيما تحديث مرحلة معينة (تستخدم في PUT /api/projects/:id/milestone)
 */
const updateMilestoneSchema = Joi.object( {
  milestoneIndex: Joi.number().integer().min( 0 ).messages( {
    'number.base': 'يجب تحديد رقم المرحلة بشكل صحيح'
  } ),
  isCompleted: Joi.boolean(),
  proofImage: Joi.string().uri().allow( '' ).optional()
} );

/**
 * سكيما تمويل مشروع (تستخدم في PUT /api/projects/:id/fund)
 * تتطلب فقط المبلغ
 */
const fundProjectSchema = Joi.object( {
  amount: Joi.number().positive().messages( {
    'number.base': 'المبلغ يجب أن يكون رقماً',
    'number.positive': 'المبلغ يجب أن يكون أكبر من صفر',
    'any.required': 'يرجى تحديد مبلغ التمويل'
  } )
} );

module.exports = {
  createProjectSchema,
  updateMilestoneSchema,
  fundProjectSchema // <-- إضافة السكيما الجديدة
};


