const mongoose = require( 'mongoose' );
const dotenv = require( 'dotenv' );

// 1. تحميل إعدادات البيئة (عشان يقرأ MONGO_URI)
dotenv.config();

// 2. استيراد النماذج (Models)
const CompletedProject = require( './models/completedProjects' );

// 3. البيانات التي نريد إدخالها
const dummyProjects = [
  {
    title: "مزرعة الهدى للدواجن",
    type: "استثماري",
    category: "زراعي",
    targetBudget: 500000,
    currentFunding: 150000,
    minContribution: 5000,
    expectedROI: "18%",
    description: "مشروع توسعة مزرعة دواجن لإنتاج البيض العضوي."
  },
  {
    title: "مستوصف الخير العام",
    type: "تطوعي/خيري",
    category: "صحي",
    targetBudget: 1200000,
    currentFunding: 800000,
    minContribution: 100,
    expectedROI: "ثواب جاري",
    description: "تجهيز وحدة غسيل كلوي لخدمة أهل القرية."
  },
  {
    title: "مصنع تدوير البلاستيك",
    type: "استثماري",
    category: "صناعي",
    targetBudget: 2000000,
    currentFunding: 0,
    minContribution: 20000,
    expectedROI: "25%",
    description: "إنشاء خط إنتاج جديد لتحويل المخلفات إلى حبيبات بلاستيكية."
  }
];

// 4. دالة التنفيذ (تستخدم الاتصال لمرة واحدة)
const seedData = async () => {
  try {
    // الاتصال باستخدام الرابط من ملف .env
    await mongoose.connect( process.env.MONGO_URI );
    console.log( "Connected to Database for seeding..." );

    // مسح البيانات القديمة لتجنب التكرار
    await CompletedProject.deleteMany();
    console.log( "Old data removed." );

    // إدخال البيانات الجديدة
    await CompletedProject.insertMany( dummyProjects );
    console.log( "Dummy projects inserted successfully!" );

    // إنهاء العملية بنجاح
    process.exit();
  } catch ( error ) {
    console.error( "Error with seeding:", error.message );
    process.exit( 1 );
  }
};

seedData();