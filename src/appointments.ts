import prisma from './lib/prisma';

export type AppointmentStatus = 'scheduled' | 'completed' | 'cancelled';

export async function bookAppointment(data: {
  patientId: number;
  doctorId: number;
  appointmentDate: Date;
  notes?: string;
}) {
  const { patientId, doctorId, appointmentDate, notes } = data;

  return prisma.appointment.create({
    data: {
      appointmentDate,
      notes,
      patient: { connect: { id: patientId } },
      doctor: { connect: { id: doctorId } },
    },
    include: { patient: true, doctor: true },
  });
}

export async function getAppointmentFull(id: number) {
  return prisma.appointment.findUniqueOrThrow({
    where: { id },
    include: { patient: true, doctor: true },
  });
}

export async function getDoctorUpcomingAppointments(doctorId: number) {
  return prisma.appointment.findMany({
    where: {
      doctorId,
      appointmentDate: { gte: new Date() },
      status: 'scheduled',
    },
    include: { patient: true },
    orderBy: { appointmentDate: 'asc' },
  });
}

export async function setAppointmentStatus(
  id: number,
  status: AppointmentStatus,
) {
  return prisma.appointment.update({
    where: { id },
    data: { status },
  });
}

export async function cancelAllPatientAppointments(patientId: number) {
  return prisma.appointment.updateMany({
    where: { patientId, status: 'scheduled' },
    data: { status: 'cancelled' },
  });
}

export async function deleteAppointment(id: number) {
  return prisma.appointment.delete({ where: { id } });
}
