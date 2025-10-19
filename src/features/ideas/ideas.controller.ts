import { type Request, type Response } from 'express'
import prisma from '../../lib/db.ts'
import { type Prisma } from '@prisma/client'

export const getIdeasController = async (req: Request, res: Response) => {
  try {
    const ideas = await prisma.idea.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    })

    res.status(200).json({
      success: true,
      data: ideas,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to get ideas',
    })
  }
}

export const createIdeaController = async (
  req: Request<unknown, unknown, Prisma.IdeaCreateInput>,
  res: Response
) => {
  try {
    const { title, description, tags, summary } = req.body

    const newIdea = await prisma.idea.create({
      data: { title, description, tags, summary },
    })

    res.status(201).json({
      success: true,
      data: newIdea,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create idea',
    })
  }
}

export const getIdeaDetailsController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params

    const idea = await prisma.idea.findUnique({
      where: { id },
    })

    if (!idea) {
      return res.status(404).json({
        success: false,
        message: 'Idea not found',
      })
    }

    res.status(200).json({
      success: true,
      data: idea,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to get idea details',
    })
  }
}

export const updateIdeaController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params
    const { title, description, tags, summary } = req.body

    const idea = await prisma.idea.findUnique({
      where: { id },
    })

    if (!idea) {
      return res.status(404).json({
        success: false,
        message: 'Idea not found',
      })
    }

    const updatedIdea = await prisma.idea.update({
      where: { id },
      data: { title, description, tags, summary },
    })

    res.status(200).json({
      success: true,
      data: updatedIdea,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update idea',
    })
  }
}

export const deleteIdeaController = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const { id } = req.params

    const idea = await prisma.idea.findUnique({
      where: { id },
    })

    if (!idea) {
      return res.status(404).json({
        success: false,
        message: 'Idea not found',
      })
    }

    await prisma.idea.delete({
      where: { id },
    })

    res.status(200).json({
      success: true,
      message: 'Idea deleted successfully',
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete idea',
    })
  }
}
