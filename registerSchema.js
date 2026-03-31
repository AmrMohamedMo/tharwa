const Joi = require( "joi" );


// in contoller
// register validation
const registerSchema = Joi.object( {
  // تم التغيير إلى username لتوحيد الأسماء مع userSchema
  username: Joi.string().trim().min( 3 ).max( 30 ).required().messages( {
    'string.empty': 'اسم المستخدم مطلوب',
    'string.min': 'اسم المستخدم يجب أن لا يقل عن 3 أحرف'
  } ),
  email: Joi.string().email().required(),
  // تم توحيد شروط كلمة المرور مع userSchema
  password: Joi.string()
    .min( 5 )
    .max( 15 )
    .required()
    .messages( {
      'string.min': 'كلمة المرور يجب أن تكون بين 5 و 15 حرفًا',
      'string.max': 'كلمة المرور طويلة جداً (بحد أقصى 15 حرفًا)',
      'string.empty': 'كلمة المرور مطلوبة'
    } ),
  // تم توحيد الصلاحيات (lowercase) لتتوافق مع userSchema
  role: Joi.string().valid( 'investor', 'entity', 'admin' ).default( 'investor' )
} );


module.exports = registerSchema;
