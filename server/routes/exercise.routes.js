/**
 * @fileoverview Routes for managing Exercises resources.
 * Base path: /api/exercises
 */

// npm installs
import express from 'express';

// project imports
import { getExercises, 
         findExercise, 
         addExercises, 
         updateExercise, 
         deleteExercise } from '../controllers/exercise.controllers.js';


// create a new router object which is an isolated instance of middleware and routing functions.
const router = express.Router();

/**
 * @route   GET /api/exercises
 * @desc    Fetch all Exercises.
 * @access  Public
 */
router.get('/',           getExercises);

/**
 * @route   GET /api/exercises/:id
 * @desc    Fetch a single Exercise.
 * @access  Public
 */
router.get('/:id',        findExercise);

/**
 * @route   POST /api/exercises/add/
 * @desc    Adds a single Exercise.
 * @body    { title: String (required), description: String, duration: Number, date: Date }
 */
router.post('/add',       addExercises);

/**
 * @route   PUT /api/exercises/:id
 * @desc    Updates an existing Exercise.
 * @access  Public
 */
router.put('/update/:id', updateExercise);

/**
 * @route   DELETE /api/exercises/:id
 * @desc    Delete an Exercise permanently.
 * @access  Public
 */
router.delete('/:id',     deleteExercise);


// Default export because we are exporting a single primary variable from this module.
export default router;