const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt-nodejs');
const validator = require('validator');
const Users = require('../models/users');

const response = require('../lib/response');
const AppError = require('../lib/Error');
const enumm = require('../config/enum');
const config = require('../config/index');

exports.getUsers = async (req, res) => {
    try {
        let users = await Users.find({});
        res.json(response.success(users, enumm.HTTP_CODES.OK));
    } catch (err) {
        res.json(response.error(err));
    }
};

exports.register = async (req, res) => {

    let body = req.body;

    try {

        if (!body.name || !body.surname || !body.email || !body.password) {
            throw new AppError( enumm.HTTP_CODES.BAD_REQUEST, 'Bad Request', 'All fields are required');
        }

        if (!validator.isEmail(body.email)) {
            throw new AppError( enumm.HTTP_CODES.BAD_REQUEST, 'Invalid Email', 'Email format is invalid');
        }

        if (body.password.length < enumm.PASS_LENGTH) {
            throw new AppError( enumm.HTTP_CODES.BAD_REQUEST, 'Weak Password', 'Password must be at least 8 characters');
        }

        let userExist = await Users.findOne({ email: body.email });

        if (userExist) {
            throw new AppError( enumm.HTTP_CODES.CONFLICT, 'Email Already Exists', 'This email already registered');
        }

        let passwordHash = bcrypt.hashSync(body.password, bcrypt.genSaltSync(10), null);

        let user = new Users({
            name: body.name,
            surname: body.surname,
            email: body.email,
            password: passwordHash,
            is_activate: true
        });

        await user.save();

        res.json(response.success({ success: true }, enumm.HTTP_CODES.CREATED));

    } catch (err) {

        res.json(response.error(err));

    }
};

exports.login = async (req, res) => {

    let body = req.body;

    try {

        if (!body.email || !body.password) {
            throw new AppError( enumm.HTTP_CODES.BAD_REQUEST, 'Bad Request', 'Email and password are required');
        }

        let user = await Users.findOne({ email: body.email });

        if (!user) {
            throw new AppError( enumm.HTTP_CODES.NOT_FOUND, 'User Not Found', 'No user found');
        }

        let compare = bcrypt.compareSync(body.password, user.password);

        if (!compare) {
            throw new AppError( enumm.HTTP_CODES.UNAUTHORIZED, 'Unauthorized', 'Password incorrect');
        }

        let token = jwt.sign(
            { id: user._id },
            config.JWT_SECRET,
            { expiresIn: '1d' }
        );

        console.log("TOKEN:", token);
        console.log("PART COUNT:", token.split('.').length);

        res.json(
            response.success({
                token,
                user: {
                    _id: user._id,
                    name: user.name,
                    surname: user.surname,
                    email: user.email
                }
            }, enumm.HTTP_CODES.OK)
        );

    } catch (err) {

        res.json(response.error(err));

    }
};

exports.update = async (req, res) => {

    try {

        const Users = require('../models/users');
        const bcrypt = require('bcrypt-nodejs');
        const validator = require('validator');

        if (req.params.id !== req.user.id) {
            return res.status(403).json({
                error: "Forbidden"
            });
        }

        const body = req.body;

        let updates = {};

        if (body.name) updates.name = body.name;

        if (body.surname) updates.surname = body.surname;

        if (body.email) {

            if (!validator.isEmail(body.email)) {
                throw new Error("Invalid email");
            }

            updates.email = body.email;

        }

        if (body.password) {
            updates.password = bcrypt.hashSync(body.password);
        }

        const updated = await Users.findByIdAndUpdate(
            req.user.id,
            updates,
            { new: true }
        );

        res.json(updated);

    } catch (err) {

        res.json({ error: err.message });

    }
};

exports.delete = async (req, res) => {

    try {

        const Users = require('../models/users');

        if (req.params.id !== req.user.id) {
            return res.status(403).json({
                error: "Forbidden"
            });
        }

        await Users.findByIdAndDelete(req.user.id);

        res.json({ success: true });

    } catch (err) {

        res.json({ error: err.message });

    }
};