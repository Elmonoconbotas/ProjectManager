import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import StatusBadge from '@/components/StatusBadge.jsx';
import AvatarStack from '@/components/AvatarStack.jsx';
import { Calendar } from 'lucide-react';
import { format } from 'date-fns';

const ProjectCard = ({ project }) => {
  const members = project.expand?.members ? 
    (Array.isArray(project.expand.members) ? project.expand.members : [project.expand.members]) 
    : [];

  return (
    <Link to={`/projects/${project.id}`}>
      <Card className="group h-full transition-all duration-200 hover:shadow-lg hover:-translate-y-1 active:scale-98 cursor-pointer">
        <CardHeader>
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-lg font-semibold line-clamp-1 group-hover:text-primary transition-colors duration-200">
              {project.name}
            </CardTitle>
            <StatusBadge status={project.status || 'Active'} type="project" />
          </div>
          <CardDescription className="line-clamp-2 min-h-[2.5rem]">
            {project.description || 'No description provided'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {members.length > 0 ? (
                <AvatarStack users={members} max={3} />
              ) : (
                <span className="text-sm text-muted-foreground">No members</span>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              <span>{format(new Date(project.updated), 'MMM d')}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};

export default ProjectCard;