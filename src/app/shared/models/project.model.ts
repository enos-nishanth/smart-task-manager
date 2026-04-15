export interface Project {
  projectId: string;
  name: string;
  description: string;
  colorTag: string;
  deadline: Date;
  ownerId: string;
  createdAt: Date;
  tasksCount?: number;
  completedTasksCount?: number;
}

export interface CreateProjectDto {
  name: string;
  description: string;
  colorTag: string;
  deadline: Date;
}