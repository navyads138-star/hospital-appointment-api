import prisma from './lib/prisma';

async function main() {
  await prisma.appointment.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.doctor.deleteMany();

  const patient1 = await prisma.patient.create({
    data: {
      name: 'Aarav Kumar',
      email: 'aarav@example.com',
      phone: '9876543210',
      dateOfBirth: new Date('2000-05-12'),
    },
  });

  const patient2 = await prisma.patient.create({
    data: {
      name: 'Diya Sharma',
      email: 'diya@example.com',
      phone: '9876543211',
      dateOfBirth: new Date('2001-08-20'),
    },
  });

  const doctor1 = await prisma.doctor.create({
    data: {
      name: 'Dr. Meera',
      specialty: 'Cardiology',
      email: 'meera.doctor@example.com',
    },
  });

  const doctor2 = await prisma.doctor.create({
    data: {
      name: 'Dr. Rahul',
      specialty: 'Dermatology',
      email: 'rahul.doctor@example.com',
    },
  });

  await prisma.appointment.createMany({
    data: [
      {
        patientId: patient1.id,
        doctorId: doctor1.id,
        appointmentDate: new Date(Date.now() + 86400000),
        status: 'scheduled',
        notes: 'Regular check-up',
      },
      {
        patientId: patient2.id,
        doctorId: doctor2.id,
        appointmentDate: new Date(Date.now() + 172800000),
        status: 'scheduled',
        notes: 'Skin consultation',
      },
    ],
  });

  console.log('Seed completed successfully.');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
