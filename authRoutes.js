const express = require( "express" );
const router = express.Router();

const validator = require( "../middlewares/validator" );
const registerSchema = require( "../validation/registerSchema" );
const loginSchema = require( "../validation/loginSchema" );

const { register, login } = require( "../controllers/authController" );

router.post( '/register', validator( registerSchema ), register );

router.post( '/login', validator( loginSchema ), login );




module.exports = router;