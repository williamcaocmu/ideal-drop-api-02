import { Router } from 'express'
import {
  createIdeaController,
  getIdeaDetailsController,
  getIdeasController,
  updateIdeaController,
  deleteIdeaController,
} from './ideas.controller.ts'
import { authMiddleware } from '../../middleware/auth.middleware.ts'

const ideasRouter = Router()

ideasRouter.get('/', getIdeasController)
ideasRouter.post('/', authMiddleware, createIdeaController)
ideasRouter.get('/:id', getIdeaDetailsController)
ideasRouter.patch('/:id', authMiddleware, updateIdeaController)
ideasRouter.delete('/:id', authMiddleware, deleteIdeaController)

export default ideasRouter

// idea 1 => user 01
// idea 2 => user 02

// login: user02 => delete/update idea 1 ???
