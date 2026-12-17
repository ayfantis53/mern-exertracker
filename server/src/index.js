/**
 * Main server entry point for the MERN application.
 * Configures middleware, connects to MongoDB, and initializes routes.
 */

// npm installs
import cors     from "cors";
import dotenv   from 'dotenv';
import express  from "express";

// project imports
import { connectDB }  from "../lib/db.js";
import userRoutes     from '../routes/user.routes.js';
import exerciseRoutes from '../routes/exercise.routes.js';


dotenv.config();    // returns an object of parsed .env file.


const app  = express(); // inititalize express.
const port = process.env.PORT || 5000;  // set port.

// Middleware setup (Needs to be above app.use routes).
app.use(cors());                       // Enable Cross-Origin Resource Sharing.
app.use(express.json());               // Parse incoming JSON payloads.

// Route setup to databases.
app.use('/api/users',     userRoutes);
app.use('/api/exercises', exerciseRoutes);

// Start the server & connect to database, PORT.
app.listen(port, () => {
    console.log(`Server is running on Port: ${port}`);
    connectDB();
});
