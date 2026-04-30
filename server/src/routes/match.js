const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');

router.post('/', async (req, res) => {
  try {
    const { weak_subject, study_mode, fresher_or_dropper } = req.body;

    const mentors = await prisma.mentorProfile.findMany({
      where: { is_profile_complete: true },
      include: { user: { select: { name: true, email: true, profile_photo_url: true } } },
    });

    const studyModeMap = { self_study: 'offline' };
    const effectiveMode = studyModeMap[study_mode] || study_mode;

    const scored = mentors.map((mentor) => {
      let score = 0;
      // subject_strength is now an array e.g. ["physics", "chemistry"]
      const subjects = Array.isArray(mentor.subject_strength) ? mentor.subject_strength : [];
      if (subjects.includes(weak_subject)) score += 3;
      if (mentor.study_mode === effectiveMode || mentor.study_mode === 'both') score += 2;
      if (mentor.fresher_or_dropper === fresher_or_dropper) score += 1;
      return { ...mentor, score };
    });

    const top3 = scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    res.json(top3);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
