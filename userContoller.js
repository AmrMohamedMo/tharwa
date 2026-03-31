const User = require( '../models/User' );


// 1. جلب الملف الشخصي للمستخدم
const getUserProfile = async ( req, res ) => {
  try {
    // نفترض أن ID المستخدم يأتي من الـ Middleware الخاص بالـ Auth (req.user.id)
    const user = await User.findById( req.user.id )
      .populate( 'savedProjects' ) // لجلب تفاصيل المشاريع التي حفظها المستخدم
      .select( '-password' ); // استثناء كلمة المرور للأمان

    if ( !user ) {
      return res.status( 404 ).json( { message: 'المستخدم غير موجود' } );
    }

    res.status( 200 ).json( user );
  } catch ( error ) {
    res.status( 500 ).json( { message: 'خطأ في جلب بيانات المستخدم', error: error.message } );
  }
};

// 2. تحديث الرصيد في المحفظة (شحن رصيد)
const topUpWallet = async ( req, res ) => {
  const { amount } = req.body;
  // تم حذف التحقق اليدوي لأن الـ Joi Validator يقوم به الآن بشكل أفضل

  try {
    const user = await User.findById( req.user.id );
    if ( !user ) return res.status( 404 ).json( { message: 'المستخدم غير موجود' } );

    // زيادة الرصيد الحالي
    user.wallet.balance += amount;
    await user.save();

    res.status( 200 ).json( {
      message: 'تم شحن الرصيد بنجاح',
      newBalance: user.wallet.balance
    } );
  } catch ( error ) {
    res.status( 500 ).json( { message: 'فشل تحديث المحفظة', error: error.message } );
  }
};


// 4. جلب إحصائيات المحفظة فقط (للوحة التحكم السريعة)
const getWalletStats = async ( req, res ) => {
  try {
    const user = await User.findById( req.user.id ).select( 'wallet' );
    if ( !user ) return res.status( 404 ).json( { message: 'المستخدم غير موجود' } );

    res.status( 200 ).json( user.wallet );
  } catch ( error ) {
    res.status( 500 ).json( { message: 'خطأ في جلب بيانات المحفظة', error: error.message } );
  }
};



module.exports = {
  getUserProfile,
  topUpWallet,
  getWalletStats
};