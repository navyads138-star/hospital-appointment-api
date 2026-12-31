import prisma from './lib/prisma';

export async function createPatient(data: {
  name: string;
  email: string;
  phone?: string;
  dateOfBirth?: Date;
}) {
  return prisma.patient.create({ data });
}

export async function getPatient(id: number) {
  return prisma.patient.findUniqueOrThrow({ where: { id } });
}

export async function searchPatients(name: string) {
  return prisma.patient.findMany({
    where: { name: { contains: name, mode: 'insensitive' } },
  });
}

export async function updatePatientPhone(id: number, phone: string) {
  return prisma.patient.update({ where: { id }, data: { phone } });
}

export async function deletePatient(id: number) {
  return prisma.patient.delete({ where: { id } });
}
