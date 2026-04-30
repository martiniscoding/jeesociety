require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const bcrypt = require('bcryptjs');
const prisma = require('./prismaClient');

// ─── MENTOR SEEDS ────────────────────────────────────────────────────────────

const mentorSeeds = [
  // Physics + Chemistry
  {
    name: 'Arjun Sharma',
    email: 'arjun@jeesociety.com',
    subject_strength: ['physics', 'chemistry'],
    study_mode: 'online',
    fresher_or_dropper: 'fresher',
    description: 'IIT Bombay. Strong in both Physics and Chemistry. Cleared JEE Advanced AIR 234. Known for making concepts crystal clear.',
    daily_hours: 'more_than_4',
    books_used: ['HC Verma', 'DC Pandey', 'NCERT Chemistry', 'OP Tandon'],
  },
  {
    name: 'Priya Nair',
    email: 'priya@jeesociety.com',
    subject_strength: ['physics', 'chemistry'],
    study_mode: 'offline',
    fresher_or_dropper: 'dropper',
    description: 'IIT Delhi AIR 189. Transformed my dropper year with a focused approach in Physics and Chemistry. Will guide you step by step.',
    daily_hours: '8_to_10',
    books_used: ['Irodov', 'DC Pandey', 'VK Jaiswal', 'NCERT Chemistry'],
  },
  {
    name: 'Rohan Mehta',
    email: 'rohan@jeesociety.com',
    subject_strength: ['physics', 'chemistry'],
    study_mode: 'both',
    fresher_or_dropper: 'fresher',
    description: 'IIT Madras. Expert in Physical Chemistry and Modern Physics. Believe in building strong fundamentals before tackling problems.',
    daily_hours: 'more_than_4',
    books_used: ['HC Verma', 'NCERT Physics', 'MS Chouhan', 'NCERT Chemistry'],
  },
  // Physics + Maths
  {
    name: 'Karan Patel',
    email: 'karan@jeesociety.com',
    subject_strength: ['physics', 'maths'],
    study_mode: 'online',
    fresher_or_dropper: 'fresher',
    description: 'IIT Bombay CSE. Scored full marks in Maths and 99 percentile in Physics. Calculus, Mechanics and Algebra are my strongest areas.',
    daily_hours: '8_to_10',
    books_used: ['HC Verma', 'Cengage Maths', 'SK Goyal', 'Arihant Maths'],
  },
  {
    name: 'Divya Iyer',
    email: 'divya@jeesociety.com',
    subject_strength: ['physics', 'maths'],
    study_mode: 'both',
    fresher_or_dropper: 'dropper',
    description: 'IIT Hyderabad. Turned my weak Maths into my strongest subject as a dropper. Expert in Coordinate Geometry, Optics and Waves.',
    daily_hours: 'more_than_4',
    books_used: ['RD Sharma', 'Cengage Maths', 'DC Pandey', 'HC Verma'],
  },
  {
    name: 'Aditya Verma',
    email: 'aditya@jeesociety.com',
    subject_strength: ['physics', 'maths'],
    study_mode: 'offline',
    fresher_or_dropper: 'fresher',
    description: 'IIT Roorkee. Strong problem solver in both Physics and Maths. Specialise in Electrostatics, Calculus and Probability.',
    daily_hours: 'more_than_4',
    books_used: ['HC Verma', 'Irodov', 'SK Goyal', 'Arihant Maths'],
  },
  // Chemistry + Maths
  {
    name: 'Sneha Kapoor',
    email: 'sneha@jeesociety.com',
    subject_strength: ['chemistry', 'maths'],
    study_mode: 'online',
    fresher_or_dropper: 'fresher',
    description: 'IIT Kharagpur. Organic Chemistry specialist with strong Maths. Scored 98 percentile in both. Patient and systematic approach.',
    daily_hours: 'more_than_4',
    books_used: ['MS Chouhan', 'NCERT Chemistry', 'Cengage Maths', 'SK Goyal'],
  },
  {
    name: 'Vikram Reddy',
    email: 'vikram@jeesociety.com',
    subject_strength: ['chemistry', 'maths'],
    study_mode: 'both',
    fresher_or_dropper: 'dropper',
    description: 'IIT Roorkee. Inorganic Chemistry and Algebra expert. From dropper to IIT in one year. Know exactly what it takes.',
    daily_hours: '8_to_10',
    books_used: ['VK Jaiswal', 'OP Tandon', 'RD Sharma', 'Cengage Maths'],
  },
  {
    name: 'Ananya Singh',
    email: 'ananya@jeesociety.com',
    subject_strength: ['chemistry', 'maths'],
    study_mode: 'offline',
    fresher_or_dropper: 'fresher',
    description: 'IIT Bombay Chemical Engineering. Strong in all branches of Chemistry and Maths. Known for making complex topics feel simple.',
    daily_hours: 'more_than_4',
    books_used: ['NCERT Chemistry', 'MS Chouhan', 'Arihant Maths', 'SK Goyal'],
  },
];

// ─── STUDENT SEEDS ───────────────────────────────────────────────────────────
// mentor_email tells the seed which mentor to assign

const studentSeeds = [
  // Physics weak students
  {
    name: 'Rahul Gupta',
    email: 'rahul@student.com',
    weak_subject: 'physics',
    study_mode: 'online',
    fresher_or_dropper: 'fresher',
    daily_hours: 'more_than_4',
    books_solved: ['HC Verma', 'NCERT Physics'],
    prep_description: 'Struggling with mechanics and electrostatics. Need conceptual clarity and problem solving strategy.',
    mentor_email: 'arjun@jeesociety.com',  // physics+chemistry, online, fresher → best match
  },
  {
    name: 'Meera Joshi',
    email: 'meera@student.com',
    weak_subject: 'physics',
    study_mode: 'self_study',
    fresher_or_dropper: 'dropper',
    daily_hours: '8_to_10',
    books_solved: ['DC Pandey', 'HC Verma'],
    prep_description: 'Dropped a year and really need to fix my Physics. Modern physics and optics are my biggest weaknesses.',
    mentor_email: 'priya@jeesociety.com',  // physics+chemistry, offline, dropper → best match
  },
  {
    name: 'Aarav Sethi',
    email: 'aarav@student.com',
    weak_subject: 'physics',
    study_mode: 'online',
    fresher_or_dropper: 'fresher',
    daily_hours: 'more_than_4',
    books_solved: ['NCERT Physics'],
    prep_description: 'First attempt JEE student. Physics feels like another language. Need someone to build my fundamentals from scratch.',
    mentor_email: 'karan@jeesociety.com',  // physics+maths, online, fresher → good match
  },
  // Chemistry weak students
  {
    name: 'Shreya Patel',
    email: 'shreya@student.com',
    weak_subject: 'chemistry',
    study_mode: 'online',
    fresher_or_dropper: 'fresher',
    daily_hours: 'more_than_4',
    books_solved: ['NCERT Chemistry'],
    prep_description: 'Organic chemistry is extremely confusing. I can never remember mechanisms and reactions. Need structured guidance.',
    mentor_email: 'sneha@jeesociety.com',  // chemistry+maths, online, fresher → perfect match
  },
  {
    name: 'Dev Sharma',
    email: 'dev@student.com',
    weak_subject: 'chemistry',
    study_mode: 'self_study',
    fresher_or_dropper: 'dropper',
    daily_hours: '8_to_10',
    books_solved: ['NCERT Chemistry', 'VK Jaiswal'],
    prep_description: 'Second attempt. Inorganic chemistry is still a mess. Need someone who has been through the dropper experience.',
    mentor_email: 'vikram@jeesociety.com',  // chemistry+maths, both, dropper → best match
  },
  {
    name: 'Ishaan Roy',
    email: 'ishaan@student.com',
    weak_subject: 'chemistry',
    study_mode: 'offline',
    fresher_or_dropper: 'fresher',
    daily_hours: 'less_than_4',
    books_solved: ['NCERT Chemistry'],
    prep_description: 'Physical chemistry is where I lose most marks. Equilibrium, electrochemistry and thermodynamics are my weak areas.',
    mentor_email: 'arjun@jeesociety.com',  // physics+chemistry, online(≈offline), fresher → good match
  },
  // Maths weak students
  {
    name: 'Ananya Das',
    email: 'ananya.das@student.com',
    weak_subject: 'maths',
    study_mode: 'online',
    fresher_or_dropper: 'fresher',
    daily_hours: 'more_than_4',
    books_solved: ['RD Sharma'],
    prep_description: 'Calculus and coordinate geometry are my biggest fears. I can do basic problems but JEE level stumps me completely.',
    mentor_email: 'karan@jeesociety.com',  // physics+maths, online, fresher → perfect match
  },
  {
    name: 'Rohan Singh',
    email: 'rohan.s@student.com',
    weak_subject: 'maths',
    study_mode: 'self_study',
    fresher_or_dropper: 'dropper',
    daily_hours: '8_to_10',
    books_solved: ['Cengage Maths', 'RD Sharma'],
    prep_description: 'Dropper here. Maths was my downfall last year. Vectors, 3D geometry and probability need serious work.',
    mentor_email: 'divya@jeesociety.com',  // physics+maths, both, dropper → perfect match
  },
  {
    name: 'Prachi Verma',
    email: 'prachi@student.com',
    weak_subject: 'maths',
    study_mode: 'online',
    fresher_or_dropper: 'fresher',
    daily_hours: 'more_than_4',
    books_solved: ['SK Goyal', 'Arihant Maths'],
    prep_description: 'Algebra and trigonometry are okay but integration and differential equations scare me. Need targeted help.',
    mentor_email: 'sneha@jeesociety.com',  // chemistry+maths, online, fresher → good match
  },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

async function seedAdmin() {
  try {
    const existing = await prisma.user.findUnique({ where: { email: process.env.ADMIN_EMAIL } });
    if (!existing) {
      const hashed = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
      await prisma.user.create({
        data: { name: 'Admin', email: process.env.ADMIN_EMAIL, password: hashed, role: 'admin' },
      });
      console.log('✓ Admin seeded');
    } else {
      console.log('- Admin already exists');
    }
  } catch (err) {
    console.error('Admin seed error:', err.message);
  }
}

async function clearAll() {
  console.log('\nClearing all existing data...');
  await prisma.complaint.deleteMany({});
  await prisma.mentorStudent.deleteMany({});
  await prisma.studentProfile.deleteMany({});
  await prisma.mentorProfile.deleteMany({});
  await prisma.user.deleteMany({ where: { role: { in: ['mentor', 'student'] } } });
  console.log('✓ All mentor and student data cleared\n');
}

async function seedMentors() {
  console.log('Seeding mentors...');
  const password = await bcrypt.hash('Mentor@123', 10);
  for (const m of mentorSeeds) {
    const user = await prisma.user.create({
      data: { name: m.name, email: m.email, password, role: 'mentor' },
    });
    await prisma.mentorProfile.create({
      data: {
        user_id: user.id,
        subject_strength: m.subject_strength,
        study_mode: m.study_mode,
        fresher_or_dropper: m.fresher_or_dropper,
        daily_hours: m.daily_hours,
        books_used: m.books_used,
        description: m.description,
        is_profile_complete: true,
      },
    });
    console.log(`  ✓ ${m.name} [${m.subject_strength.join(' + ')}] | ${m.study_mode} | ${m.fresher_or_dropper}`);
  }
}

async function seedStudents() {
  console.log('\nSeeding students with mentor assignments...');
  const password = await bcrypt.hash('Student@123', 10);

  for (const s of studentSeeds) {
    // Find assigned mentor profile
    const mentorUser = await prisma.user.findUnique({ where: { email: s.mentor_email } });
    if (!mentorUser) {
      console.error(`  ✗ Mentor not found: ${s.mentor_email}`);
      continue;
    }
    const mentorProfile = await prisma.mentorProfile.findUnique({ where: { user_id: mentorUser.id } });

    // Create student user
    const user = await prisma.user.create({
      data: { name: s.name, email: s.email, password, role: 'student' },
    });

    // Create student profile with mentor assigned
    const studentProfile = await prisma.studentProfile.create({
      data: {
        user_id: user.id,
        weak_subject: s.weak_subject,
        study_mode: s.study_mode,
        fresher_or_dropper: s.fresher_or_dropper,
        daily_hours: s.daily_hours,
        books_solved: s.books_solved,
        prep_description: s.prep_description,
        assigned_mentor_id: mentorProfile.id,
        is_profile_complete: true,
      },
    });

    // Create payment record
    await prisma.mentorStudent.create({
      data: {
        mentor_id: mentorProfile.id,
        student_id: studentProfile.id,
        payment_status: 'paid',
        razorpay_order_id: `seed_order_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        razorpay_payment_id: `seed_pay_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      },
    });

    // Increment mentor student count
    await prisma.mentorProfile.update({
      where: { id: mentorProfile.id },
      data: { student_count: { increment: 1 } },
    });

    console.log(`  ✓ ${s.name} [weak: ${s.weak_subject}] → ${mentorUser.name}`);
  }
}

// ─── MAIN ────────────────────────────────────────────────────────────────────

async function main() {
  await clearAll();
  await seedAdmin();
  await seedMentors();
  await seedStudents();

  // Print summary
  const mentorCount = await prisma.mentorProfile.count();
  const studentCount = await prisma.studentProfile.count();
  const matchCount = await prisma.mentorStudent.count();
  console.log('\n────────────────────────────────');
  console.log(`Mentors:  ${mentorCount}`);
  console.log(`Students: ${studentCount}`);
  console.log(`Matches:  ${matchCount}`);
  console.log('Seeding complete ✓');
  console.log('────────────────────────────────\n');

  await prisma.$disconnect();
}

module.exports = { seedAdmin };

if (require.main === module) {
  main().catch(console.error);
}
