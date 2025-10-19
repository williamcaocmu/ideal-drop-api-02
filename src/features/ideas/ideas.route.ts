import { Router } from 'express'
import {
  createIdeaController,
  getIdeaDetailsController,
  getIdeasController,
  updateIdeaController,
  deleteIdeaController,
} from './ideas.controller.ts'

const ideasRouter = Router()

ideasRouter.get('/', getIdeasController)
ideasRouter.post('/', createIdeaController)
ideasRouter.get('/:id', getIdeaDetailsController)
ideasRouter.patch('/:id', updateIdeaController)
ideasRouter.delete('/:id', deleteIdeaController)

export default ideasRouter
