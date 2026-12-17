// npm installs
import mongoose from "mongoose";


/**
 * * Represents a User in the application.
 * @typedef {Object} userSchema
 * @property {string} username - Display name shown in the UI.
 */

// assign the Mongoose Schema constructor function.
const newSchema = mongoose.Schema;

// create a new schema object.
const userSchema = newSchema({
    username: {
        type:       String,
        required:   true,
        unique:     true,
        trim:       true,
        minlength:  3,
    },
}, {
    timestamps: true,       // Automatically add 'createdAt' and 'updatedAt' fields.
});

// Compile the schema into a Model (creates/uses the 'users' collection in MongoDB).
const User = mongoose.model('User', userSchema);


// Default exports used because we are exporting a single primary Object from this module.
export default User;