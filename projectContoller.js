const Project = require( '../models/Project' ); // افترضنا أن الموديل في هذا المسار
const User = require( '../models/User' ); // <-- هام: استيراد موديل المستخدم لخصم الرصيد

/**
 * @desc    Create a new project
 * @route   POST /api/projects
 * @access  Private
 */
const createProject = async ( req, res ) => {
  try {

    const { title, type, financialData, performance } = req.body;

    // إنشاء مشروع جديد مع ربطه بالمستخدم المسجل حالياً
    const project = new Project( {
      title,
      type,
      owner: req.user.id, // يتم الحصول عليه من Middleware التحقق
      financialData,
      performance
    } );

    const savedProject = await project.save();

    res.status( 201 ).json( {
      success: true,
      data: savedProject
    } );



  } catch ( error ) {
    res.status( 400 ).json( {
      success: false,
      message: error.message
    } );
  }
};

/**
 * @desc    Get all projects (with filtering)
 * @route   GET /api/projects
 * @access  Public
 */
const getProjects = async ( req, res ) => {
  try {
    // جلب المشاريع مع بيانات صاحب المشروع (الاسم والإيميل فقط للخصوصية)
    const projects = await Project.find().populate( 'owner', 'username email' );

    res.status( 200 ).json( {
      success: true,
      count: projects.length,
      data: projects
    } );
  } catch ( error ) {
    res.status( 500 ).json( {
      success: false,
      message: error.message
    } );
  }
};

/**
 * @desc    Get single project by ID
 * @route   GET /api/projects/:id
 * @access  Public
 */
const getProjectById = async ( req, res ) => {
  try {
    const project = await Project.findById( req.params.id ).populate( 'owner', 'username email' );

    if ( !project ) {
      return res.status( 404 ).json( { success: false, message: 'Project not found' } );
    }

    res.status( 200 ).json( { success: true, data: project } );
  } catch ( error ) {
    res.status( 500 ).json( { success: false, message: error.message } );
  }
};

/**
 * @desc    Update project funding (Investment/Contribution)
 * @route   PUT /api/projects/:id/fund
 * @access  Private
 */
const fundProject = async ( req, res ) => {
  try {
    // بما أن الـ Validator يمرر 'amount' فقط، فنحن نعتمد عليها مباشرة
    const { amount } = req.body;
    // تعديل: السماح باستقبال المعرف من الرابط (لراوت المشروع) أو من البودي (لراوت المستخدم)
    const projectId = req.params.id || req.body.projectId;
    const investorId = req.user.id; // بافتراض وجود Auth Middleware

    // 1. التحقق من صحة المبلغ (Validation)
    if ( !amount || amount <= 0 ) {
      return res.status( 400 ).json( {
        success: false,
        message: 'Please provide a valid amount greater than 0'
      } );
    }

    // --- إضافة منطق الخصم من المحفظة (هام جداً) ---
    const user = await User.findById( investorId );
    if ( !user ) {
      return res.status( 404 ).json( { success: false, message: 'User not found' } );
    }

    if ( user.wallet.balance < amount ) {
      return res.status( 400 ).json( { success: false, message: 'رصيدك غير كافٍ لإتمام هذه العملية' } );
    }

    // خصم المبلغ وتحديث بيانات المستخدم
    user.wallet.balance -= amount;
    user.wallet.investedAmount += amount;
    if ( !user.savedProjects.includes( projectId ) ) {
      user.savedProjects.push( projectId );
    }
    await user.save();
    // ----------------------------------------------

    // 2. البحث عن المشروع
    const project = await Project.findById( projectId );
    if ( !project ) {
      return res.status( 404 ).json( { success: false, message: 'Project not found' } );
    }

    // 3. التحقق من حالة المشروع (لا يمكن تمويل مشروع مكتمل أو ملغي)
    if ( project.status !== 'active' && project.status !== 'pending' ) {
      return res.status( 400 ).json( {
        success: false,
        message: `Cannot fund a project with status: ${ project.status }`
      } );
    }

    // 4. تحديث البيانات باستخدام منطق أكثر أماناً
    const target = project.financialData.targetBudget;
    const currentTotal = project.financialData.currentFunding + amount;

    // تحديث الحقول
    project.financialData.currentFunding += amount;
    project.financialData.escrowBalance += amount;

    // تحديث نسبة التمويل فقط
    project.performance.fundingProgress = Math.min( ( currentTotal / target ) * 100, 100 );
    
    // تحديث النسبة العامة لتساوي نسبة التمويل في هذه المرحلة
    project.performance.progressPercentage = project.performance.fundingProgress;

    // تحديث الحالة إذا اكتمل التمويل
    if ( currentTotal >= target ) {
      project.status = 'funded';
    }

    // 5. إضافة سجل الممول (بافتراض وجود مصفوفة داخل المشروع أو جدول منفصل)
    // يُفضل دائماً تسجيل المعاملة لضمان حقوق الممول
    project.investors.push( {
      user: investorId,
      amount: amount,
      date: Date.now()
    } );

    await project.save();

    res.status( 200 ).json( {
      success: true,
      message: 'Funding successful',
      data: {
        currentFunding: project.financialData.currentFunding,
        remainingBalance: user.wallet.balance, // إضافة الرصيد المتبقي (كانت موجودة في investInProject)
        status: project.status,
        progress: project.performance.progressPercentage,
        fundingProgress: project.performance.fundingProgress
      }
    } );

  } catch ( error ) {
    res.status( 500 ).json( { success: false, message: error.message } );
  }
};



// /**
//  * @desc    Update milestones (Transparency)
//  * @route   PUT /api/projects/:id/milestone
//  * @access  Private (Owner Only)
//  */
const updateMilestone = async ( req, res ) => {
  try {
    const { milestoneIndex, isCompleted, proofImage } = req.body;


    // return console.log(`sss`)
    const project = await Project.findById( req.params.id );

    // 1. التحقق السريع (Guard Clauses)
    if ( !project ) return res.status( 404 ).json( { success: false, message: 'المشروع غير موجود' } );
    if ( project.owner.toString() !== req.user.id ) return res.status( 401 ).json( { success: false, message: 'غير مصرح لك' } );

    const milestone = project.performance.milestones[ milestoneIndex ];
    if ( !milestone ) return res.status( 400 ).json( { success: false, message: 'المرحلة غير موجودة' } );

    // 2. تحديث المرحلة (مباشرة ومنظمة)
    milestone.isCompleted = isCompleted;
    if ( proofImage ) milestone.proofImage = proofImage;

    // 3. تحديث نسبة الإنجاز في سطر واحد
    const total = project.performance.milestones.length;
    const done = project.performance.milestones.filter( m => m.isCompleted ).length;
    project.performance.executionProgress = total > 0 ? ( done / total ) * 100 : 0;
    
    // تحديث النسبة العامة لتتبع التنفيذ الفعلي بعد اكتمال التمويل
    project.performance.progressPercentage = project.performance.executionProgress;

    await project.save();
    res.status( 200 ).json( { success: true, data: project } );

  } catch ( error ) {
    res.status( 500 ).json( { success: false, message: error.message } );
  }
};


const deleteProject = async ( req, res ) => {
  try {
    const project = await Project.findById( req.params.id );

    if ( !project ) {
      return res.status( 404 ).json( { success: false, message: 'Project not found' } );
    } else if ( project.owner.toString() !== req.user.id ) {
      return res.status( 401 ).json( { success: false, message: 'Not authorized to delete this project' } );
    } else {
      await project.deleteOne(); // تم التحديث: remove() deprecated in Mongoose 6+
      res.status( 200 ).json( { success: true, message: 'Project deleted successfully' } );
    }
  } catch ( error ) {
    res.status( 500 ).json( { success: false, message: error.message } );
  }
};




module.exports = {
  createProject,
  getProjects,
  getProjectById,
  fundProject,
  updateMilestone,
  deleteProject
};
