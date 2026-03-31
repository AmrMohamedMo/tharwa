

const express = require( 'express' );
const mongoose = require( 'mongoose' );
const dotenv = require( 'dotenv' ).config( { quiet: true } );
const app = express();

// Middleware
app.use( express.json() );



async function dbConnection () {
  try {
    const conn = await mongoose.connect( process.env.MONGO_URI );
    console.log( `MongoDB Connected: ${ conn.connection.host }` );
  } catch ( error ) {
    console.error( `Error: ${ error.message }` );
    process.exit( 1 );
  }
};
dbConnection();





// 1. اختبار الخادم
app.get( '/', ( req, res ) => {
  res.send( 'الخادم يعمل بنجاح! المرحلة الأولى بدأت.' );
} );


// --- المسارات الأساسية (Routes) ---
app.use( '/api/auth', require( './Routes/authRoutes' ) );
app.use( '/api/users', require( './Routes/userRoutes' ) );
app.use( '/api/projects', require( './Routes/projectRoutes' ) );




// تشغيل الخادم
const PORT = process.env.PORT || 5000;
app.listen( PORT, () => {
  console.log( `🚀 الخادم يعمل على الرابط: http://localhost:${ PORT }` );
} );
