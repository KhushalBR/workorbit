const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

function computeSalary(monthlyWage, workingDays = 22) {
  const wage = Math.max(0, Number(monthlyWage) || 0);
  const basicSalary = Math.round(wage * 0.5);
  const hra = Math.round(basicSalary * 0.5);
  const standardAllowance = 4167;
  const performanceBonus = Math.round(basicSalary * 0.0833);
  const lta = Math.round(basicSalary * 0.0833);
  const computedComponents = basicSalary + hra + standardAllowance + performanceBonus + lta;
  const fixedAllowance = Math.max(0, Math.round(wage - computedComponents));
  const pfEmployee = Math.round(basicSalary * 0.12);
  const pfEmployer = Math.round(basicSalary * 0.12);
  const professionalTax = 200;
  const netSalary = Math.max(0, wage - (pfEmployee + professionalTax));

  return {
    monthlyWage: wage,
    basicSalary,
    hra,
    standardAllowance,
    performanceBonus,
    lta,
    fixedAllowance,
    pfEmployee,
    pfEmployer,
    professionalTax,
    netSalary,
    workingDays,
  };
}

async function main() {
  console.log('Clearing existing records...');
  await prisma.salaryStructure.deleteMany();
  await prisma.leaveRequest.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();

  console.log('Seeding demo users...');
  const adminPass = await bcrypt.hash('admin123', 10);
  const hrPass = await bcrypt.hash('hr12345', 10);
  const empPass = await bcrypt.hash('emp12345', 10);

  const usersData = [
    {
      email: 'admin@dayflow.io',
      employeeId: 'DFSC20260001',
      passwordHash: adminPass,
      role: 'ADMIN',
      profile: {
        fullName: 'Sarah Connor',
        company: 'Dayflow Technologies',
        department: 'Executive & Management',
        jobTitle: 'Chief Operations Officer',
        phone: '+91 98765 43210',
        avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
        managerName: 'Board of Directors',
        dateOfBirth: '1988-05-14',
        address: '104 Tech Park Boulevard, Indiranagar, Bengaluru, Karnataka 560038',
        bankName: 'HDFC Bank',
        accountNumber: '50100492817492',
        ifscCode: 'HDFC0001234',
        panNumber: 'ABCDE1234F',
        uanNumber: '100987654321',
        aboutMe: 'Operations and organizational leader with 12+ years of experience scaling technology teams.',
        skills: 'Leadership, Strategic Planning, Talent Management, Budgeting, HR Operations',
        experience: 'COO @ Dayflow Technologies (2022-Present), VP Operations @ CloudCorp (2018-2022)',
        education: 'MBA in Operations - IIM Bangalore (2014)',
      },
      wage: 150000,
    },
    {
      email: 'hr@dayflow.io',
      employeeId: 'DFMS20260002',
      passwordHash: hrPass,
      role: 'HR',
      profile: {
        fullName: 'Michael Scott',
        company: 'Dayflow Technologies',
        department: 'Human Resources',
        jobTitle: 'People & Culture Lead',
        phone: '+91 98111 22334',
        avatarUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80',
        managerName: 'Sarah Connor',
        dateOfBirth: '1985-03-15',
        address: '42 Cyber City, DLF Phase 2, Gurugram, Haryana 122002',
        bankName: 'ICICI Bank',
        accountNumber: '002105018392',
        ifscCode: 'ICIC0000021',
        panNumber: 'MSCPT8492K',
        uanNumber: '100234567890',
        aboutMe: 'Passionate HR specialist focused on employee engagement, compliant payroll, and culture.',
        skills: 'Talent Acquisition, Payroll, Compliance, Conflict Resolution, Employee Relations',
        experience: 'People Lead @ Dayflow (2021-Present), Senior HR Manager @ Dunder Mifflin (2015-2021)',
        education: 'Master of Human Resource Management - XLRI Jamshedpur (2013)',
      },
      wage: 90000,
    },
    {
      email: 'alex.chen@dayflow.io',
      employeeId: 'DFAC20260003',
      passwordHash: empPass,
      role: 'EMPLOYEE',
      profile: {
        fullName: 'Alex Chen',
        company: 'Dayflow Technologies',
        department: 'Engineering',
        jobTitle: 'Senior Full-Stack Engineer',
        phone: '+91 98222 33445',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        managerName: 'Sarah Connor',
        dateOfBirth: '1994-08-22',
        address: '702 Skyline Towers, Whitefield, Bengaluru, Karnataka 560066',
        bankName: 'State Bank of India',
        accountNumber: '30492817492',
        ifscCode: 'SBIN0004567',
        panNumber: 'ALXCH9988G',
        uanNumber: '100345678901',
        aboutMe: 'Full-stack software architect specializing in Next.js, Node.js, Prisma, and distributed systems.',
        skills: 'TypeScript, Next.js, React, Node.js, PostgreSQL, Docker, AWS, Redis',
        experience: 'Senior Engineer @ Dayflow (2023-Present), Full Stack Dev @ NeoTech (2020-2023)',
        education: 'B.Tech in Computer Science - IIT Madras (2016)',
      },
      wage: 80000,
    },
    {
      email: 'priya.sharma@dayflow.io',
      employeeId: 'DFPS20260004',
      passwordHash: empPass,
      role: 'EMPLOYEE',
      profile: {
        fullName: 'Priya Sharma',
        company: 'Dayflow Technologies',
        department: 'Product & Design',
        jobTitle: 'Lead UI/UX Designer',
        phone: '+91 98333 44556',
        avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
        managerName: 'Sarah Connor',
        dateOfBirth: '1996-11-03',
        address: '304 Palm Grove, Bandra West, Mumbai, Maharashtra 400050',
        bankName: 'Axis Bank',
        accountNumber: '91201004829104',
        ifscCode: 'UTIB0000123',
        panNumber: 'PRYSH5544H',
        uanNumber: '100456789012',
        aboutMe: 'Design system craftsman designing intuitive, accessible, and delightful digital user interfaces.',
        skills: 'Figma, Design Systems, User Research, Prototyping, Wireframing, Tailwind CSS',
        experience: 'Lead Designer @ Dayflow (2022-Present), Product Designer @ PixelCraft (2019-2022)',
        education: 'Bachelor of Design (B.Des) - NID Ahmedabad (2018)',
      },
      wage: 72000,
    },
    {
      email: 'david.miller@dayflow.io',
      employeeId: 'DFDM20260005',
      passwordHash: empPass,
      role: 'EMPLOYEE',
      profile: {
        fullName: 'David Miller',
        company: 'Dayflow Technologies',
        department: 'Engineering',
        jobTitle: 'Cloud & DevOps Architect',
        phone: '+91 98444 55667',
        avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        managerName: 'Alex Chen',
        dateOfBirth: '1992-04-18',
        address: '15 Highline Residency, HITEC City, Hyderabad, Telangana 500081',
        bankName: 'Kotak Mahindra Bank',
        accountNumber: '48192837492',
        ifscCode: 'KKBK0000456',
        panNumber: 'DVDML3322J',
        uanNumber: '100567890123',
        aboutMe: 'Cloud infrastructure engineer focused on Kubernetes, CI/CD automation, and high availability.',
        skills: 'Kubernetes, Terraform, AWS, Docker, Linux, Prometheus, Grafana, PostgreSQL',
        experience: 'DevOps Architect @ Dayflow (2023-Present), SRE @ CloudScale (2018-2023)',
        education: 'B.E in Information Technology - BITS Pilani (2014)',
      },
      wage: 85000,
    },
  ];

  const createdUsers = [];

  for (const u of usersData) {
    const user = await prisma.user.create({
      data: {
        email: u.email,
        employeeId: u.employeeId,
        passwordHash: u.passwordHash,
        role: u.role,
        profile: {
          create: u.profile,
        },
      },
    });

    const salary = computeSalary(u.wage);
    await prisma.salaryStructure.create({
      data: {
        userId: user.id,
        monthlyWage: salary.monthlyWage,
        basicSalary: salary.basicSalary,
        hra: salary.hra,
        standardAllowance: salary.standardAllowance,
        performanceBonus: salary.performanceBonus,
        lta: salary.lta,
        fixedAllowance: salary.fixedAllowance,
        pfEmployee: salary.pfEmployee,
        pfEmployer: salary.pfEmployer,
        professionalTax: salary.professionalTax,
        netSalary: salary.netSalary,
        workingDays: salary.workingDays,
        effectiveDate: '2026-01-01',
      },
    });

    createdUsers.push(user);
  }

  console.log('Seeding attendance and leave records...');
  const today = new Date().toISOString().split('T')[0];

  // User 0 (Sarah - Admin): Checked in today at 09:30 AM
  const sarahCheckIn = new Date();
  sarahCheckIn.setHours(9, 30, 0, 0);
  await prisma.attendance.create({
    data: {
      userId: createdUsers[0].id,
      date: today,
      checkInTime: sarahCheckIn,
      workHours: 4.5,
      extraHours: 0,
      status: 'PRESENT',
    },
  });

  // User 1 (Michael - HR): Checked in today at 09:00 AM
  const michaelCheckIn = new Date();
  michaelCheckIn.setHours(9, 0, 0, 0);
  await prisma.attendance.create({
    data: {
      userId: createdUsers[1].id,
      date: today,
      checkInTime: michaelCheckIn,
      workHours: 5.0,
      extraHours: 0,
      status: 'PRESENT',
    },
  });

  // User 2 (Alex - Employee): Checked in today at 10:00 AM
  const alexCheckIn = new Date();
  alexCheckIn.setHours(10, 0, 0, 0);
  await prisma.attendance.create({
    data: {
      userId: createdUsers[2].id,
      date: today,
      checkInTime: alexCheckIn,
      workHours: 4.0,
      extraHours: 0,
      status: 'PRESENT',
    },
  });

  // User 3 (Priya - Employee): On Approved Sick Leave today!
  await prisma.attendance.create({
    data: {
      userId: createdUsers[3].id,
      date: today,
      status: 'ON_LEAVE',
      workHours: 0,
      extraHours: 0,
    },
  });

  // User 4 (David - Employee): Absent today (not checked in yet)
  await prisma.attendance.create({
    data: {
      userId: createdUsers[4].id,
      date: today,
      status: 'ABSENT',
      workHours: 0,
      extraHours: 0,
    },
  });

  // Add past 5 days attendance for Alex Chen to populate the Attendance log table nicely
  for (let i = 1; i <= 5; i++) {
    const pastDateObj = new Date();
    pastDateObj.setDate(pastDateObj.getDate() - i);
    const pastDateStr = pastDateObj.toISOString().split('T')[0];

    const cin = new Date(pastDateObj);
    cin.setHours(9, 30, 0, 0);
    const cout = new Date(pastDateObj);
    cout.setHours(18, 30 + (i * 10), 0, 0);
    const totalHours = (cout.getTime() - cin.getTime()) / (1000 * 60 * 60);
    const workHours = Math.round(totalHours * 10) / 10;
    const extraHours = Math.max(0, Math.round((workHours - 8.0) * 10) / 10);

    await prisma.attendance.create({
      data: {
        userId: createdUsers[2].id,
        date: pastDateStr,
        checkInTime: cin,
        checkOutTime: cout,
        workHours,
        extraHours,
        status: 'PRESENT',
      },
    });
  }

  // Seed Leave Requests
  await prisma.leaveRequest.create({
    data: {
      userId: createdUsers[3].id,
      leaveType: 'SICK',
      startDate: today,
      endDate: today,
      daysCount: 1,
      reason: 'Viral fever and doctor consultation',
      status: 'APPROVED',
      reviewerComments: 'Approved. Get well soon!',
      reviewedBy: 'Michael Scott (HR)',
    },
  });

  const nextWeekStart = new Date();
  nextWeekStart.setDate(nextWeekStart.getDate() + 5);
  const nextWeekEnd = new Date();
  nextWeekEnd.setDate(nextWeekEnd.getDate() + 7);

  await prisma.leaveRequest.create({
    data: {
      userId: createdUsers[2].id,
      leaveType: 'PAID',
      startDate: nextWeekStart.toISOString().split('T')[0],
      endDate: nextWeekEnd.toISOString().split('T')[0],
      daysCount: 3,
      reason: 'Family vacation and personal travel',
      status: 'PENDING',
    },
  });

  const lastWeekStart = new Date();
  lastWeekStart.setDate(lastWeekStart.getDate() - 10);
  const lastWeekEnd = new Date();
  lastWeekEnd.setDate(lastWeekEnd.getDate() - 9);

  await prisma.leaveRequest.create({
    data: {
      userId: createdUsers[4].id,
      leaveType: 'PAID',
      startDate: lastWeekStart.toISOString().split('T')[0],
      endDate: lastWeekEnd.toISOString().split('T')[0],
      daysCount: 2,
      reason: 'Attending DevOps India Conference',
      status: 'APPROVED',
      reviewerComments: 'Approved for professional development',
      reviewedBy: 'Michael Scott (HR)',
    },
  });

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });