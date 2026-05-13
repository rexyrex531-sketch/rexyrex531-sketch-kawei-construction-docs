import { Router } from 'express';
import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  addTeamMember,
} from '../controllers/projectController';
import { authMiddleware, roleMiddleware } from '../middleware/authMiddleware';

const router = Router();

// All project routes require authentication
router.use(authMiddleware);

// POST /api/projects
router.post('/', roleMiddleware(['manager', 'admin']), createProject);

// GET /api/projects
router.get('/', getProjects);

// GET /api/projects/:id
router.get('/:id', getProjectById);

// PUT /api/projects/:id
router.put('/:id', updateProject);

// DELETE /api/projects/:id
router.delete('/:id', deleteProject);

// POST /api/projects/team/add
router.post('/team/add', roleMiddleware(['manager', 'admin']), addTeamMember);

export default router;