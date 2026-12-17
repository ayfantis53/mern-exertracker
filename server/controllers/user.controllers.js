// project imports
import User from '../models/user.model.js';


/** --------------------------------------------------------------------------
 * @route   GET /users/
 * @desc    Get all existing Users.
 * @access  Private 
 * -------------------------------------------------------------------------- */
export const getUsers = (req, res) => {
    User.find()
        .then(users => res.json(users))
        .catch(err => res.status(400).json('Error: ' + err));
};


/** --------------------------------------------------------------------------
 * @route   POST /users/add/
 * @desc    Create a new user.
 * @access  Private 
 * -------------------------------------------------------------------------- */
export const addUsers = (req, res) => {
    const username = req.body.username;
    const newUser  = new User({ username });

    newUser.save()
           .then(() => res.json('User Added!'))
           .catch(err => res.status(400).json('Error: ' + err))
};