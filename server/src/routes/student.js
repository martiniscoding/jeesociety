const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');
const authMiddleware = require('../middleware/auth');

// GET student profile
router.get('/profile', authMiddleware(['student']), async (req, res) => {
  try {
    const profile = await prisma.studentProfile.findUnique({
      where: { user_id: req.user.id },
      include: { user: { select: { name: true, email: true } } },
    });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET student's assigned mentor
router.get('/mentor', authMiddleware(['student']), async (req, res) => {
  try {
    const profile = await prisma.studentProfile.findUnique({
      where: { user_id: req.user.id },
    });
    if (!profile || !profile.assigned_mentor_id)
      return res.json(null);

    const mentor = await prisma.mentorProfile.findUnique({
      where: { id: profile.assigned_mentor_id },
      include: { user: { select: { name: true, email: true, profile_photo_url: true } } },
    });
    res.json(mentor);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST complaint
router.post('/complaint', authMiddleware(['student']), async (req, res) => {
  try {
    const { mentor_id, complaint_text } = req.body;
    const profile = await prisma.studentProfile.findUnique({ where: { user_id: req.user.id } });
    if (!profile) return res.status(404).json({ message: 'Student profile not found' });

    const complaint = await prisma.complaint.create({
      data: {
        student_id: profile.id,
        mentor_id,
        complaint_text,
      },
    });
    res.status(201).json(complaint);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET student complaints
router.get('/complaints', authMiddleware(['student']), async (req, res) => {
  try {
    const profile = await prisma.studentProfile.findUnique({ where: { user_id: req.user.id } });
    if (!profile) return res.json([]);

    const complaints = await prisma.complaint.findMany({
      where: { student_id: profile.id },
      include: {
        mentor: { include: { user: { select: { name: true } } } },
      },
      orderBy: { created_at: 'desc' },
    });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
