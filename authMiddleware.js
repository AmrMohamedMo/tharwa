const jwt = require( 'jsonwebtoken' );
const User = require( '../models/User' );

// Middleware للتحقق من التوكن وحماية المسارات
const protect = async ( req, res, next ) => {
  let token;

  // التأكد من وجود التوكن في الـ Headers (Authorization: Bearer <token>)
  if ( req.headers.authorization && req.headers.authorization.startsWith( 'Bearer' ) ) {
    try {
      // استخراج التوكن
      token = req.headers.authorization.split( ' ' )[ 1 ];

      // فك تشفير التوكن (تأكد من وجود JWT_SECRET في ملف .env)
      const decoded = jwt.verify( token, process.env.JWT_SECRET );

      // جلب بيانات المستخدم وإضافتها للطلب (req) بدون كلمة المرور
      req.user = await User.findById( decoded.id ).select( '-password' );

      if ( !req.user ) {
        return res.status( 401 ).json( { message: 'المستخدم صاحب هذا التوكن لم يعد موجوداً' } );
      }

      next(); // الانتقال للعملية التالية (Controller)

    } catch ( error ) {
      console.error( error );
      return res.status( 401 ).json( { message: 'غير مصرح لك، التوكن غير صالح' } );
    }
  }

  if ( !token ) {
    return res.status( 401 ).json( { message: 'غير مصرح لك، لا يوجد توكن' } );
  }
};



module.exports = protect ;