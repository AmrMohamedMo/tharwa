
const Joi = require( 'joi' );

/**
 * سكيما تسجيل مستخدم جديد (Register)
 */
const UserSchema = Joi.object( {
  username: Joi.string()
    .trim()
    .min( 3 )
    .max( 30 )
    .required()
    .messages( {
      'string.empty': 'اسم المستخدم مطلوب',
      'string.min': 'اسم المستخدم يجب أن لا يقل عن 3 أحرف'
    } ),

  email: Joi.string()
    .email()
    .required()
    .messages( {
      'string.email': 'يرجى إدخال بريد إلكتروني صحيح',
      'string.empty': 'البريد الإلكتروني مطلوب'
    } ),

  password: Joi.string()
    .min( 5 )
    .required()
    .messages( {
      'string.min': 'كلمة المرور يجب أن لا تقل عن 5 أحرف',
      'string.empty': 'كلمة المرور مطلوبة'
    } ),

  role: Joi.string()
    .valid( 'investor', 'entity', 'admin' )
    .default( 'investor' )
    .messages( {
      'any.only': 'الصلاحية المختارة غير صالحة'
    } ),

  // الحقول التالية غالباً لا يتم إرسالها من المستخدم مباشرة عند التسجيل 
  // ولكن يتم التعامل معها داخلياً، أضفتها هنا لتكون السكيما شاملة
  wallet: Joi.object( {
    balance: Joi.number().min( 0 ).default( 0 ),
    investedAmount: Joi.number().min( 0 ).default( 0 ),
    totalReturns: Joi.number().min( 0 ).default( 0 )
  } ).optional(),
  // هي عبارة عن نص (String) يتكون فقط من حروف نظام الـ Hex (من 0-9 ومن a-f)
  //  وأن يكون طوله بالضبط 24 حرفاً"
  // عكسها: هو .required()
  savedProjects: Joi.array().items( Joi.string().hex().length( 24 ) ).optional()
} );

module.exports =
  UserSchema;
