const express = require('express');
const router = express.Router();
const crypto = require('crypto');
const prisma = require('../prismaClient');
const authMiddleware = require('../middleware/auth');

let Razorpay;
try {
  Razorpay = require('razorpay');
} catch {
  Razorpay = null;
}

function getRazorpay() {
  if (!Razorpay) return null;
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || keyId.includes('your_') || !keySecret || keySecret.includes('your_')) return null;
  return new Razorpay({ key_id: keyId, key_secret: keySecret });
}

// POST /api/payment/create-order  (student must be logged in)
router.post('/create-order', authMiddleware(['student']), async (req, res) => {
  try {
    const { mentor_id } = req.body;
    const razorpay = getRazorpay();
    console.log(req.body)
    if (!razorpay) {
      return res.json({
        id: `mock_order_${Date.now()}`,
        amount: 99900,
        currency: 'INR',
        mock: true,
      });
    }

    const order = await razorpay.orders.create({
      amount: 99900,
      currency: 'INR',
      receipt: `rcpt_${Date.now()}`,
    });
    res.json(order);
  } catch (err) {
    console.error('Razorpay create-order error:', JSON.stringify(err, null, 2));
    const message = err?.error?.description || err?.message || 'Razorpay order creation failed';
    res.status(500).json({ message });
  }
});

// POST /api/payment/complete  — verify payment + assign mentor atomically
router.post('/complete', authMiddleware(['student']), async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, mentor_id } = req.body;

    // 1. Verify Razorpay signature (skip for mock orders)
    if (!razorpay_order_id.startsWith('mock_order_')) {
      const secret = process.env.RAZORPAY_KEY_SECRET;
      const body = `${razorpay_order_id}|${razorpay_payment_id}`;
      const expectedSig = crypto.createHmac('sha256', secret).update(body).digest('hex');
      if (expectedSig !== razorpay_signature) {
        return res.status(400).json({ message: 'Payment verification failed. Please contact support.' });
      }
    }

    // 2. Get student profile
    const studentProfile = await prisma.studentProfile.findUnique({
      where: { user_id: req.user.id },
    });
    if (!studentProfile) {
      return res.status(404).json({ message: 'Student profile not found' });
    }

    // 3. Check mentor exists and is complete
    const mentor = await prisma.mentorProfile.findUnique({
      where: { id: mentor_id },
    });
    if (!mentor || !mentor.is_profile_complete) {
      return res.status(404).json({ message: 'Mentor not found' });
    }

    // 4. Prevent duplicate assignment
    const alreadyAssigned = await prisma.mentorStudent.findFirst({
      where: { student_id: studentProfile.id, payment_status: 'paid' },
    });
    if (alreadyAssigned) {
      return res.status(409).json({ message: 'You already have a mentor assigned' });
    }

    // 5. Assign mentor atomically
    await prisma.$transaction([
      prisma.studentProfile.update({
        where: { id: studentProfile.id },
        data: { assigned_mentor_id: mentor_id },
      }),
      prisma.mentorStudent.create({
        data: {
          mentor_id,
          student_id: studentProfile.id,
          payment_status: 'paid',
          razorpay_order_id,
          razorpay_payment_id: razorpay_payment_id || null,
        },
      }),
      prisma.mentorProfile.update({
        where: { id: mentor_id },
        data: { student_count: { increment: 1 } },
      }),
    ]);

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
