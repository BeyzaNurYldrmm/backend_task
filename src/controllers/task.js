const validator = require('validator');

const Tasks = require('../models/task');

const response = require('../lib/response');
const AppError = require('../lib/Error');
const enumm = require('../config/enum');



exports.create = async (req, res) => {
    let body = req.body;
    try {
        if (!body.title) {
            throw new AppError( enumm.HTTP_CODES.BAD_REQUEST, 'Bad Request', 'Title is required' );
        }

        let task = new Tasks({
            title: body.title,
            description: body.description || '',
            isDone: body.is_completed || false,
            userId: req.user.id
        });
        await task.save();
        res.json(response.success( task,enumm.HTTP_CODES.CREATED )
        );
    } catch (err) {
        res.json(response.error(err));
    }
};

exports.getAll = async (req, res) => {
    try {
        let tasks = await Tasks.find({ userId: req.user.id});
        res.json( response.success( tasks,enumm.HTTP_CODES.OK ));
    } catch (err) {
        res.json(response.error(err));
    }
};

exports.getById = async (req, res) => {
    try {
        const Tasks = require('../models/task');
        const task = await Tasks.findById(req.params.id);
        if (!task || task.userId.toString() !== req.user.id) {
            return res.status(404).json({error: "Not found" });
        }
        res.json(task);
    } catch (err) {
        res.json({ error: err.message });
    }
};

exports.update = async (req, res) => {
    try {
        const Tasks = require('../models/task');
        const task = await Tasks.findById(req.params.id);
        if (!task || task.userId.toString() !== req.user.id) {
            return res.status(403).json({error: "Forbidden"});
        }
        Object.assign(task, req.body);
        await task.save();
        res.json(task);
    } catch (err) {
        res.json({ error: err.message });
    }
};

exports.delete = async (req, res) => {
    try {
        const Tasks = require('../models/task');
        const task = await Tasks.findById(req.params.id);
        if (!task || task.userId.toString() !== req.user.id) {
            return res.status(403).json({error: "Forbidden" });
        }
        await task.deleteOne();
        res.json({ success: true });
    } catch (err) {
        res.json({ error: err.message });
    }
};