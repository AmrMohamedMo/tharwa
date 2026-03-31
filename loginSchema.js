const Joi = require( "joi" );

const loginSchema = Joi.object( {
  email: Joi.string()
    .email( {
      // Segments تعني الأجزاء المفصولة بنقاط في اسم النطاق (Domain)
      minDomainSegments: 2,
      // الـ TLDs هي اختصار لـ (Top-Level Domains)، وهي الخواتيم التي ينتهي بها الإيميل.
      tlds: { allow: [ 'com', 'net', 'org' ] }
      // تفعيل الـ tlds لكل النطاقات المسجلة رسمياً في منظمة IANA دون تحديد أسماء{ tlds: { allow: true } })
    } )
    .lowercase().required().messages( {
      'string.email': 'يرجى إدخال بريد إلكتروني صالح',
      'any.required': 'البريد الإلكتروني حقل مطلوب'
    } ),
  password: Joi.string()
    .min( 8 )
    .max( 30 )
    .required()
    .messages( {
      'string.min': 'كلمة المرور لا يمكن أن تكون أقل من 8 أحرف',
      'any.required': 'كلمة المرور مطلوبة'
    } )
} );

module.exports = loginSchema
