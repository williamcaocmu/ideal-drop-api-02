import { type Request, type Response } from 'express'
import prisma from '../../lib/db.ts'
import { type Prisma, type User } from '@prisma/client'
import {
  createIdea,
  deleteIdeaById,
  getIdeaById,
  updateIdeaById,
} from './ideas.service.ts'

export const getIdeasController = async (req: Request, res: Response) => {
  try {
    const ideas = await prisma.idea.findMany({
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        title: true,
        summary: true,
        tags: true,
        createdAt: true,
        author: {
          select: {
            id: true,
            name: true,
          },
        },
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

    const user = (req as Request & { user: User }).user

    const newIdea = await createIdea(
      { title, description, tags, summary },
      user.id
    )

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

    const idea = await getIdeaById(id)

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

    const idea = await getIdeaById(id)

    if (!idea) {
      return res.status(404).json({
        success: false,
        message: 'Idea not found',
      })
    }

    const updatedIdea = await updateIdeaById(id, {
      title,
      description,
      tags,
      summary,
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
    const user = (req as unknown as Request & { user: User }).user

    const idea = await getIdeaById(id)

    if (!idea) {
      return res.status(404).json({
        success: false,
        message: 'Idea not found',
      })
    }

    // // Authorization: resource
    if (idea.authorId !== user.id) {
      return res.status(403).json({
        success: false,
        message: 'You are not authorized to delete this idea',
      })
    }

    await deleteIdeaById(id)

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
