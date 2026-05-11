var express = require('express');
var router = express.Router();

const taskController = require('../controllers/task');
const auth = require('../middleware/auth');

/**
 * @openapi
 * /task:
 *   post:
 *     summary: Create task
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: created
 */
router.post('/task', auth, taskController.create);

/**
 * @openapi
 * /tasks:
 *   get:
 *     summary: Get all tasks
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: success
 */
router.get('/tasks', auth, taskController.getAll);

/**
 * @openapi
 * /tasks/{id}:
 *   get:
 *     summary: Get task by id
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: success
 */
router.get('/tasks/:id', auth, taskController.getById);

/**
 * @openapi
 * /tasks/{id}:
 *   put:
 *     summary: Update task
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: updated
 */
router.put('/tasks/:id', auth, taskController.update);

/**
 * @openapi
 * /tasks/{id}:
 *   delete:
 *     summary: Delete task
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: deleted
 */
router.delete('/tasks/:id', auth, taskController.delete);

module.exports = router;