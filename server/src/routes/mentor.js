const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');
const authMiddleware = require('../middleware/auth');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../../uploads')),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage });

// GET mentor profile
router.get('/profile', authMiddleware(['mentor']), async (req, res) => {
  try {
    const profile = await prisma.mentorProfile.findUnique({
      where: { user_id: req.user.id },
      include: { user: { select: { name: true, email: true, profile_photo_url: true } } },
    });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT mentor profile (onboarding)
router.put('/profile', authMiddleware(['mentor']), upload.single('profile_photo'), async (req, res) => {
  try {
    const { subject_strength, study_mode, fresher_or_dropper, daily_hours, books_used, description } = req.body;

    const data = {
      subject_strength: subject_strength ? (typeof subject_strength === 'string' ? JSON.parse(subject_strength) : subject_strength) : null,
      study_mode,
      fresher_or_dropper,
      daily_hours,
      books_used: books_used ? (typeof books_used === 'string' ? JSON.parse(books_used) : books_used) : null,
      description,
      is_profile_complete: true,
    };

    if (req.file) {
      await prisma.user.update({
        where: { id: req.user.id },
        data: { profile_photo_url: `/uploads/${req.file.filename}` },
      });
    }

    const profile = await prisma.mentorProfile.update({
      where: { user_id: req.user.id },
      data,
    });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET mentor's students
router.get('/students', authMiddleware(['mentor']), async (req, res) => {
  try {
    const mentorProfile = await prisma.mentorProfile.findUnique({
      where: { user_id: req.user.id },
    });
    if (!mentorProfile) return res.status(404).json({ message: 'Mentor profile not found' });

    const records = await prisma.mentorStudent.findMany({
      where: { mentor_id: mentorProfile.id },
      include: {
        student: {
          include: { user: { select: { name: true, email: true } } },
        },
      },
      orderBy: { assigned_at: 'desc' },
    });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
