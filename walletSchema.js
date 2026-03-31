const Joi = require( 'joi' );

/**
 * سكيما شحن المحفظة
 * تتطلب فقط المبلغ (amount)
 */
const topUpSchema = Joi.object( {
  amount: Joi.number().positive().required().messages( {
    'number.base': 'المبلغ يجب أن يكون رقماً',
    'number.positive': 'المبلغ يجب أن يكون أكبر من صفر',
    'any.required': 'يرجى تحديد المبلغ المراد شحنه'
  } )
} );

/**
 * سكيما الاستثمار في مشروع
 */
const investSchema = Joi.object( {
  projectId: Joi.string().hex().length( 24 ).required(),
  amount: Joi.number().positive().required()
} );

module.exports = { topUpSchema, investSchema };



/*

const Joi = require('joi');


const registerUserSchema = Joi.object( {
  username: Joi.string().min( 3 ).max( 30 ).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min( 6 ).required(),
  phone: Joi.string().pattern( /^[0-9]+$/ ).min( 10 ).optional()
} );


const topUpSchema = Joi.object( {
  amount: Joi.number().positive().required()
} );


const investSchema = Joi.object( {
  projectId: Joi.string().required(),
  amount: Joi.number().positive().min( 10 ).required() // حد أدنى للاستثمار مثلاً 10
} );


const logoutSchema = Joi.object( {
  refreshToken: Joi.string().required().messages( {
    'string.empty': 'Refresh token is required for logout',
    'any.required': 'You must provide a refresh token to logout safely'
  } )
} );

module.exports = {
  registerUserSchema,
  topUpSchema,
  investSchema,
  logoutSchema
};
*/