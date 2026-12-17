/**
 * @fileoverview Routes for managing Users resources.
 * Base path: /api/users
 */

// npm installs
import express from 'express';

// project imports
import { getUsers, addUsers } from '../controllers/user.controllers.js';


// create a new router object which is an isolated instance of middleware and routing functions.
const router = express.Router();

/**
 * @route   GET /api/users
 * @desc    Fetch all users.
 * @access  Public
 */
router.get('/',     getUsers);

/**
 * @route   POST /api/users
 * @desc    Create a new User.
 * @body    { title: String (required), description: String }
 */
router.post('/add', addUsers);


// Default exports used because we are exporting a single primary variable from this module.
export default router;