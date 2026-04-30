const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');
const authMiddleware = require('../middleware/auth');

const adminAuth = authMiddleware(['admin']);

// GET stats
router.get('/stats', adminAuth, async (req, res) => {
  try {
    const [totalMentors, totalStudents, activeMatches, openComplaints] = await Promise.all([
      prisma.mentorProfile.count(),
      prisma.studentProfile.count(),
      prisma.mentorStudent.count({ where: { payment_status: 'paid' } }),
      prisma.complaint.count({ where: { status: 'open' } }),
    ]);
    res.json({ totalMentors, totalStudents, activeMatches, openComplaints });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET all mentors
router.get('/mentors', adminAuth, async (req, res) => {
  try {
    const mentors = await prisma.mentorProfile.findMany({
      include: { user: { select: { name: true, email: true, profile_photo_url: true } } },
      orderBy: { student_count: 'desc' },
    });
    res.json(mentors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET all complaints
router.get('/complaints', adminAuth, async (req, res) => {
  try {
    const complaints = await prisma.complaint.findMany({
      include: {
        student: { include: { user: { select: { name: true } } } },
        mentor: { include: { user: { select: { name: true } } } },
      },
      orderBy: { created_at: 'desc' },
    });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT resolve complaint
router.put('/complaints/:id/resolve', adminAuth, async (req, res) => {
  try {
    const complaint = await prisma.complaint.update({
      where: { id: req.params.id },
      data: { status: 'resolved' },
    });
    res.json(complaint);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
