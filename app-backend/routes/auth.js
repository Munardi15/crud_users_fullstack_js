const express = require('express');
const router = express.Router();
const auth = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/register', auth.register); // in production protect or disable
router.post('/login', auth.login);
router.get('/me', authMiddleware, auth.me);
router.post("/logout", (req, res) => {
  return res.json({ message: "Logout berhasil" });
});

module.exports = router;
