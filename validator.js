

    // 1. joi validation
const validator = (schema) => {
  return (req, res, next) => {
    // تنفيذ التحقق
    //  دي الدالة اللي بتبدأ عملية الفحص فعلياً validate()
    const { error, value } = schema.validate(
        // "البيانات" اللي إحنا عايزين نتأكد من صحتها قبل ما نبعتها لقاعدة البيانات
      req.body, {
      abortEarly: false, // إظهار كل الأخطاء وليس أول خطأ فقط
      stripUnknown: true, // حذف أي حقول إضافية غير موجودة في الSchema
    });

    if (error) {
      // إذا وجد خطأ، نوقف العملية ونرسل رسالة الخطأ
      return res.status(400).json({
        status: "fail",
        errors: error.details.map((detail) => detail.message),
      });
    }

    // --- السطر السحري (الـ Override) ---
    // هنا نقوم باستبدال req.body الأصلية بالقيمة المنظمة (value) التي تخرج من Joi
    // الـ value دي هي اللي فيها الـ default values والـ trimming
    req.body = value;

    next(); // الانتقال للـ Controller وأنت مطمن
  };
};

module.exports = validator;