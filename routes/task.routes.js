const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getAll, create, update, remove, uploadFile } = require('../controllers/task.controller');
const { auth } = require('../middleware/auth');
const { validateBody } = require('../middleware/validate');
const Joi = require('joi');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '..', '..', 'uploads');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `${unique}${path.extname(file.originalname)}`);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith('image/')) cb(null, true);
  else cb({ status: 400, message: 'Only image files allowed' }, false);
};

const upload = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } });

const taskSchema = Joi.object({
  title: Joi.string().required(),
  description: Joi.string().optional().allow(''),
  completed: Joi.boolean().optional()
});

router.use(auth);
router.get('/', getAll);
router.post('/', validateBody(taskSchema), create);
router.patch('/:id', validateBody(Joi.object({ title: Joi.string().optional(), completed: Joi.boolean().optional(), description: Joi.string().optional().allow('') })), update);
router.delete('/:id', remove);
router.post('/:id/upload', upload.single('file'), uploadFile);

module.exports = router;