// npm installs
import mongoose from "mongoose";


/**
 * Represents a single exercise entry created by a user.
 * @typedef {Object} goalSchema
 * @property {string} username    - The unique ID or username of the user who created the exercise.
 * @property {string} description - The descriptive text or content of the entry.
 * @property {string} duration    - The duration the exercise will happen.
 * @property {string} date        - The date of the entry.
 */

// assign the Mongoose Schema constructor function.
const newSchema = mongoose.Schema;

// create a new schema object.
const exerciseSchema = newSchema({
    username:    { type: String, required: true },
    description: { type: String, required: true },
    duration:    { type: Number, required: true },
    date:        { type: Date,   required: true },
}, {
    timestamps: true,       // Automatically add 'createdAt' and 'updatedAt' fields.
});

// Compile the schema into a Model (creates/uses the 'exercises' collection in MongoDB).
const Exercise = mongoose.model('Exercise', exerciseSchema);


// Default exports used because we are exporting a single primary Object from this module.
export default Exercise;