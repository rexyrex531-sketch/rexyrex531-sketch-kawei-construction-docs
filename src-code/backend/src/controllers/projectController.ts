import { Request, Response } from 'express';
import prisma from '../config/database';
import { logger } from '../utils/logger';

interface AuthRequest extends Request {
  userId?: string;
  userRole?: string;
}

interface CreateProjectBody {
  name: string;
  description: string;
  location: string;
  budget: number;
  startDate: string;
  endDate: string;
  status: 'planning' | 'ongoing' | 'completed';
}

export const createProject = async (req: AuthRequest, res: Response) => {
  try {
    const { name, description, location, budget, startDate, endDate, status } = req.body as CreateProjectBody;

    const project = await prisma.project.create({
      data: {
        name,
        description,
        location,
        budget,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        status,
        managerId: req.userId!,
      },
    });

    logger.info(`Project created: ${project.id} by ${req.userId}`);

    res.status(201).json(project);
  } catch (error) {
    logger.error('Create project error:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
};

export const getProjects = async (req: AuthRequest, res: Response) => {
  try {
    const projects = await prisma.project.findMany({
      include: { manager: { select: { id: true, name: true, email: true } } },
    });

    res.json(projects);
  } catch (error) {
    logger.error('Get projects error:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
};

export const getProjectById = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({
      where: { id },
      include: {
        manager: { select: { id: true, name: true, email: true } },
        team: true,
        documents: true,
        updates: true,
      },
    });

    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    logger.error('Get project error:', error);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
};

export const updateProject = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    if (project.managerId !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const updatedProject = await prisma.project.update({
      where: { id },
      data: updates,
    });

    logger.info(`Project updated: ${id}`);

    res.json(updatedProject);
  } catch (error) {
    logger.error('Update project error:', error);
    res.status(500).json({ error: 'Failed to update project' });
  }
};

export const deleteProject = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }

    if (project.managerId !== req.userId && req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await prisma.project.delete({ where: { id } });

    logger.info(`Project deleted: ${id}`);

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    logger.error('Delete project error:', error);
    res.status(500).json({ error: 'Failed to delete project' });
  }
};

export const addTeamMember = async (req: AuthRequest, res: Response) => {
  try {
    const { projectId, userId } = req.body;

    const teamMember = await prisma.teamMember.create({
      data: { projectId, userId, assignedBy: req.userId! },
    });

    logger.info(`Team member added to project: ${projectId}`);

    res.status(201).json(teamMember);
  } catch (error) {
    logger.error('Add team member error:', error);
    res.status(500).json({ error: 'Failed to add team member' });
  }
};