

const { required } = require( 'joi' );
const mongoose = require( 'mongoose' );


// --- نموذج المشروع المتطور (Comprehensive Project Model) ---
const projectSchema = new mongoose.Schema( {
  title: {
    type: String,
    required: [ true, 'يجب إضافة عنوان للمشروع' ],
    trim: true,
    maxlength: [ 100, 'العنوان لا يمكن أن يتجاوز 100 حرف' ]
  },
  type: {
    type: String,
    enum: [ 'investment', 'charitable' ], // تم توحيد المسمى إلى charitable ليتناسب مع الأنظمة الشائعة
    required: [ true, 'يرجى تحديد نوع المشروع' ]
  },
  status: {
    type: String,
    enum: [ 'pending', 'active', 'funded', 'completed', 'rejected' ],
    default: 'pending'
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }, // صاحب المشروع (Entity)
  investors: [ {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false
    },
    amount: { type: Number, required: false },
    date: { type: Date, default: Date.now }
  } ],

  financialData: {
    targetBudget: {
      type: Number,
      required: [ false, 'الميزانية المستهدفة مطلوبة' ]
    },
    minContribution: {
      type: Number,
      default: 0
    },
    currentFunding: {
      type: Number,
      default: 0
    },
    expectedROI: {
      type: Number, // نسبة العائد المتوقعة للمستثمرين
      default: 0
    },
    escrowBalance: {
      type: Number, // رصيد الحساب الوسيط المحتجز للمشروع
      default: 0
    }
  },
  // الاداء
  performance: {
    // النسبة المئوية العامة (يمكن إبقاؤها كمتوسط أو حذفها)
    progressPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    fundingProgress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    executionProgress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    // مراحل الإنجاز (Milestones)
    milestones: [ {
      title: {
        type: String,
        required: false
      },
      isCompleted: {
        type: Boolean,
        default: false
      },
      proofImage: String, // رابط الصورة التي تثبت اكتمال المرحلة
      completedAt: Date
    } ]
  }
} );


const Project = mongoose.model( 'Project', projectSchema );

module.exports = Project;