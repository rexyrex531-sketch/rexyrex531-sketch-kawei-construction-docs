'use client';

import Link from 'next/link';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const statusColors = {
    planning: 'bg-yellow-100 text-yellow-800',
    ongoing: 'bg-blue-100 text-blue-800',
    completed: 'bg-green-100 text-green-800',
  };

  return (
    <Link href={`/projects/${project.id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 cursor-pointer">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[project.status as keyof typeof statusColors]}`}>
            {project.status}
          </span>
        </div>

        <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>

        <div className="space-y-2 text-sm text-gray-600">
          <p><strong>Location:</strong> {project.location}</p>
          <p><strong>Budget:</strong> ${project.budget.toLocaleString()}</p>
          <p><strong>Start:</strong> {new Date(project.startDate).toLocaleDateString()}</p>
        </div>
      </div>
    </Link>
  );
}