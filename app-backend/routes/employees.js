const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/employeeController');
const authMiddleware = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.use(authMiddleware);
router.get('/', ctrl.list);
router.post('/', upload.single('photo'), ctrl.create);      
router.get('/:id', ctrl.getOne);
router.put('/:id', upload.single('photo'), ctrl.update);   
router.delete('/:id', ctrl.remove);

module.exports = router;
