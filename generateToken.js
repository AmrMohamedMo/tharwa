const jwt = require( "jsonwebtoken" );

/**
 * دالة لإنشاء JWT Token
 * @param {string} id - معرف المستخدم من قاعدة البيانات
 * @param {string} role - دور المستخدم (admin, investor, etc.)
 */
const generateToken = ( id, role ) => {
  // نقوم بتوقيع التوكن باستخدام المعرف والدور
  return jwt.sign(
    { id, role },
    process.env.JWT_SECRET || 'fallback_secret_key',
    {
      expiresIn: "30d", // مدة صلاحية التوكن (30 يوماً)
    }
  );
};

module.exports = generateToken;