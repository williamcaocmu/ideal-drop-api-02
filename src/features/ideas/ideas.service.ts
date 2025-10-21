import prisma from '../../lib/db.ts'
import { Prisma } from '@prisma/client'

export const getIdeaById = async (id: string) => {
  const idea = await prisma.idea.findUnique({
    where: { id },
  })

  return idea
}

export const createIdea = async (
  data: Prisma.IdeaCreateInput,
  authorId: string
) => {
  const idea = await prisma.idea.create({
    data: {
      ...data,
      author: {
        connect: {
          id: authorId,
        },
      },
    },
  })

  return idea
}

export const updateIdeaById = async (
  id: string,
  data: Prisma.IdeaUpdateInput
) => {
  const idea = await prisma.idea.update({
    where: { id },
    data,
  })

  return idea
}

export const deleteIdeaById = async (id: string) => {
  const idea = await prisma.idea.delete({
    where: { id },
  })

  return idea
}
