import prisma from './lib/prisma';
import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from './patients';
import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from './doctors';
import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from './appointments';

async function main() {
  const unique = Date.now();

  const patient = await createPatient({
    name: 'Test Patient',
    email: `patient${unique}@example.com`,
    phone: '9000000000',
    dateOfBirth: new Date('2002-04-10'),
  });
  console.log('1. Patient created:', patient.name);

  const foundPatient = await getPatient(patient.id);
  console.log('2. Patient fetched:', foundPatient.email);

  const searchedPatients = await searchPatients('test patient');
  console.log('3. Patient search results:', searchedPatients.length);

  await updatePatientPhone(patient.id, '9111111111');
  console.log('4. Patient phone updated.');

  const doctor = await createDoctor({
    name: 'Dr. Test',
    specialty: 'Cardiology',
    email: `doctor${unique}@example.com`,
  });
  console.log('5. Doctor created:', doctor.name);

  const foundDoctor = await getDoctor(doctor.id);
  console.log('6. Doctor fetched:', foundDoctor.specialty);

  const doctors = await listDoctorsBySpecialty('cardiology');
  console.log('7. Doctors by specialty:', doctors.length);

  const appointment = await bookAppointment({
    patientId: patient.id,
    doctorId: doctor.id,
    appointmentDate: new Date(Date.now() + 86400000),
    notes: 'Test appointment',
  });
  console.log('8. Appointment booked:', appointment.id);

  const fullAppointment = await getAppointmentFull(appointment.id);
  console.log('9. Full appointment:', fullAppointment.patient.name);

  const upcoming = await getDoctorUpcomingAppointments(doctor.id);
  console.log('10. Upcoming doctor appointments:', upcoming.length);

  try {
    await deleteDoctor(doctor.id);
  } catch (error) {
    console.log('11. Doctor delete protection:', (error as Error).message);
  }

  await setAppointmentStatus(appointment.id, 'completed');
  console.log('12. Appointment status updated.');

  const secondAppointment = await bookAppointment({
    patientId: patient.id,
    doctorId: doctor.id,
    appointmentDate: new Date(Date.now() + 172800000),
    notes: 'Second test appointment',
  });

  const cancelled = await cancelAllPatientAppointments(patient.id);
  console.log('13. Patient appointments cancelled:', cancelled.count);

  await deleteAppointment(appointment.id);
  await deleteAppointment(secondAppointment.id);
  console.log('14. Appointment records deleted.');

  await deletePatient(patient.id);
  console.log('15. Patient deleted.');

  await deleteDoctor(doctor.id);
  console.log('16. Doctor deleted.');
}

main()
  .catch((error) => {
    console.error('Test failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
