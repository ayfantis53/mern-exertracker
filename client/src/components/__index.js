/**
 * @fileoverview Barrel file for centralizing and re-exporting authentication and page components.
 * Allows cleaner imports across the application (e.g., `import { Dashboard, Login } from './pages'`).
 * @module components
 */

// Form to log a new exercise.
export { default as CreateExercise } from './CreateExercise';

// Form to register a new user.
export { default as CreateUser     } from './CreateUser';

// Form to update an existing exercise.
export { default as EditExercise   } from './EditExercise';

// // Main dashboard displaying all logged exercises.
export { default as ExercisesList  } from './ExercisesList';

// Top navigation bar for routing.
export { default as Navbar         } from './Navbar';