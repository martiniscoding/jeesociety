const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../prismaClient');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../../uploads')),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage });

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
}

// Mentor Register
router.post('/mentor/register', upload.single('profile_photo'), async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'All fields required' });

    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return res.status(409).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const photoUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const user = await prisma.user.create({
      data: { name, email, password: hashed, role: 'mentor', profile_photo_url: photoUrl },
    });
    await prisma.mentorProfile.create({ data: { user_id: user.id } });

    const token = signToken(user);
    res.status(201).json({ token, user: { id: user.id, name, email, role: 'mentor', profile_photo_url: photoUrl } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Mentor Login
router.post('/mentor/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || user.role !== 'mentor')
      return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = signToken(user);
    res.json({ token, user: { id: user.id, name: user.name, email, role: 'mentor', profile_photo_url: user.profile_photo_url } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Student Register (pre-payment — creates account only, mentor assigned after payment)
router.post('/student/register', async (req, res) => {
  try {
    const { name, email, password, phone, weak_subject, study_mode, fresher_or_dropper, daily_hours, books_solved, prep_description } = req.body;
    if (!name || !email || !password || !phone)
      return res.status(400).json({ message: 'All fields required' });

    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return res.status(409).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { name, email, password: hashed, role: 'student' },
    });

    await prisma.studentProfile.create({
      data: {
        user_id: user.id,
        phone,
        weak_subject,
        study_mode,
        fresher_or_dropper,
        daily_hours,
        books_solved: books_solved || null,
        prep_description,
        is_profile_complete: true,
      },
    });

    const token = signToken(user);
    res.status(201).json({ token, user: { id: user.id, name, email, role: 'student' } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Student account rollback — called if payment order creation fails right after registration
router.delete('/student/me', require('../middleware/auth')(['student']), async (req, res) => {
  try {
    const hasPaidMentor = await prisma.mentorStudent.findFirst({
      where: { student: { user_id: req.user.id }, payment_status: 'paid' },
    });
    if (hasPaidMentor) return res.status(403).json({ message: 'Cannot delete account with active mentor' });

    await prisma.studentProfile.deleteMany({ where: { user_id: req.user.id } });
    await prisma.user.delete({ where: { id: req.user.id } });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Student Login
router.post('/student/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || user.role !== 'student')
      return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = signToken(user);
    res.json({ token, user: { id: user.id, name: user.name, email, role: 'student' } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin Login
router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || user.role !== 'admin')
      return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = signToken(user);
    res.json({ token, user: { id: user.id, name: user.name, email, role: 'admin' } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get current user
router.get('/me', require('../middleware/auth')(), async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, name: true, email: true, role: true, profile_photo_url: true },
    });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
