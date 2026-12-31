import prisma from './lib/prisma';

export async function createDoctor(data: {
  name: string;
  specialty: string;
  email: string;
}) {
  return prisma.doctor.create({ data });
}

export async function getDoctor(id: number) {
  return prisma.doctor.findUniqueOrThrow({ where: { id } });
}

export async function listDoctorsBySpecialty(specialty: string) {
  return prisma.doctor.findMany({
    where: { specialty: { equals: specialty, mode: 'insensitive' } },
  });
}

export async function deleteDoctor(id: number) {
  try {
    return await prisma.doctor.delete({ where: { id } });
  } catch (error) {
    if (
      error &&
      typeof error === 'object' &&
      'code' in error &&
      error.code === 'P2003'
    ) {
      throw new Error('Cannot delete a doctor who still has appointments.');
    }
    throw error;
  }
}
