const User = require( "../models/User" );

const bcrypt = require( "bcrypt" );

const generateToken = require( "../Utils/generateToken" );

const register = async ( req, res ) => {
  try {

    // 1. استخراج البيانات من الـ value المنقحة وليس من req.body
    // ملاحظة: لا داعي لعمل if (!username || ...) لأن Joi قام بهذه المهمة بالفعل
    const { username, email, password, role } = req.body;

    // 2. التحقق من وجود المستخدم مسبقاً
    const Exist = await User.findOne( { email } );
    if ( Exist ) return res.status( 400 ).json( { msg: "Account Already exist" } );

    // 3. تشفير كلمة المرور
    const hashPass = await bcrypt.hash( password, 10 );

    // 4. إنشاء المستخدم
    // نستخدم البيانات التي تم فحصها وتشفيرها
    const newUser = await User.create( {
      username,
      email,
      password: hashPass, // نضع كلمة المرور المشفرة هنا
      role: role || "investor"   // القيمة الافتراضية الصحيحة حسب الموديل
    } );

    // 4. إنشاء التوكن (ليتم تسجيل الدخول تلقائياً بعد التسجيل)
    const token = generateToken( newUser._id, newUser.role );

    // 5. إرسال الرد النهائي مع التوكن والبيانات الأساسية للمستخدم
    return res.status( 201 ).json( {
      msg: "تم إنشاء الحساب بنجاح",
      token,
      data: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role
      }
    } );

  } catch ( error ) {
    console.error( error ); // مهم للمطور لمعرفة سبب الخطأ في الكونسول
    return res.status( 500 ).json( { msg: "حدث خطأ في الخادم" } );
  }
};



const login = async ( req, res ) => {
  try {
    // 1. الحصول على البيانات
    const { email, password } = req.body;

    // 2. البحث عن المستخدم
    const user = await User.findOne( { email } );
    if ( !user ) {
      return res.status( 404 ).json( { msg: "هذا الحساب غير موجود، يرجى التسجيل أولاً" } );
    }

    // 3. مطابقة كلمة المرور
    const matchPass = await bcrypt.compare( password, user.password );
    if ( !matchPass ) {
      return res.status( 400 ).json( { msg: "كلمة المرور غير صحيحة" } );
    }

    // 4. إنشاء التوكن
    const token = generateToken( user._id, user.role );

    // 5. التعديل الناقص: إرسال الرد النهائي ✅
    res.status( 200 ).json( {
      msg: "تم تسجيل الدخول بنجاح",
      token, // إرسال التوكن للـ Frontend
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    } );

  } catch ( error ) {
    console.error( error );
    res.status( 500 ).json( { msg: "حدث خطأ في السيرفر" } );
  }
};


module.exports = {
  register,
  login
};
