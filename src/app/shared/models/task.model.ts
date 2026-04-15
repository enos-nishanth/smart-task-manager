export interface Task {
  taskId: string;
  title: string;
  description: string;
  dueDate: Date;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'ToDo' | 'InProgress' | 'InReview' | 'Done';
  categoryId: string;
  projectId?: string;
  createdBy: string;
  createdAt: Date;
  subtasks?: Subtask[];
  assignees?: TaskAssignee[];
  labels?: Label[];
  comments?: TaskComment[];
  attachments?: TaskAttachment[];
  timeLogs?: TimeLog[];
  watchers?: string[];
  recurrenceType?: 'Daily' | 'Weekly' | 'Monthly';
  recurrenceInterval?: number;
  isArchived?: boolean;
}

export interface Subtask {
  subtaskId: string;
  taskId: string;
  title: string;
  isCompleted: boolean;
}

export interface TaskAssignee {
  assigneeId: string;
  taskId: string;
  userId: string;
  assignedAt: Date;
  user?: User;
}

export interface Label {
  labelId: string;
  name: string;
  color: string;
  createdBy: string;
}

export interface TaskComment {
  commentId: string;
  taskId: string;
  userId: string;
  commentText: string;
  postedAt: Date;
  user?: User;
}

export interface TaskAttachment {
  attachmentId: string;
  taskId: string;
  uploadedBy: string;
  fileName: string;
  filePath: string;
  fileSize: number;
  uploadedAt: Date;
}

export interface TimeLog {
  logId: string;
  taskId: string;
  userId: string;
  hoursSpent: number;
  description: string;
  loggedAt: Date;
}

export interface CreateTaskDto {
  title: string;
  description: string;
  dueDate: Date;
  priority: string;
  categoryId: string;
  projectId?: string;
  assigneeIds?: string[];
}

export interface TaskFilter {
  status?: string;
  priority?: string;
  assignee?: string;
  dueDate?: DateRange;
  label?: string;
  projectId?: string;
}

export interface DateRange {
  start: Date;
  end: Date;
}

export interface User {
  userId: string;
  fullName: string;
  email: string;
  avatarUrl?: string;
}

export interface CreateTaskTemplate {
  templateId: string;
  name: string;
  title: string;
  description: string;
  priority: string;
  categoryId: string;
  subtasks: TemplateSubtask[];
}

export interface TemplateSubtask {
  templateSubtaskId: string;
  templateId: string;
  subtaskTitle: string;
}