import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Calendar, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { format, isPast, isToday, addDays } from 'date-fns';

const TaskCard = ({ task, onClick }) => {
  const project = task.expand?.project;
  const assignee = task.expand?.assigned_to;

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
      case 'Low': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800';
      default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Done': return <CheckCircle2 className="h-4 w-4 text-emerald-500" />;
      case 'In Progress': return <Clock className="h-4 w-4 text-blue-500" />;
      default: return <div className="h-4 w-4 rounded-full border-2 border-muted-foreground" />;
    }
  };

  const getDueDateDisplay = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    const past = isPast(date) && !isToday(date);
    const soon = !past && date <= addDays(new Date(), 3);
    
    let colorClass = 'text-muted-foreground';
    if (task.status !== 'Done') {
      if (past) colorClass = 'text-red-500 font-medium';
      else if (soon) colorClass = 'text-yellow-600 dark:text-yellow-500 font-medium';
    }

    return (
      <div className={`flex items-center gap-1.5 text-xs ${colorClass}`}>
        {past && task.status !== 'Done' ? <AlertCircle className="h-3.5 w-3.5" /> : <Calendar className="h-3.5 w-3.5" />}
        <span>{format(date, 'MMM d')}</span>
      </div>
    );
  };

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <Card 
      className="group transition-all duration-200 hover:shadow-md hover:border-primary/30 cursor-pointer"
      onClick={() => onClick && onClick(task)}
    >
      <CardContent className="p-5">
        <div className="flex justify-between items-start mb-3 gap-2">
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex-shrink-0">
              {getStatusIcon(task.status)}
            </div>
            <div>
              <h4 className="font-medium text-base leading-tight group-hover:text-primary transition-colors line-clamp-2">
                {task.title}
              </h4>
              {project && (
                <Link 
                  to={`/projects/${project.id}`} 
                  className="text-xs text-muted-foreground hover:text-primary hover:underline mt-1 inline-block"
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.name}
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/50">
          <div className="flex items-center gap-3">
            {assignee ? (
              <Avatar className="h-7 w-7 border border-border">
                <AvatarFallback className="bg-primary/10 text-primary text-[10px] font-medium">
                  {getInitials(assignee.name || assignee.email)}
                </AvatarFallback>
              </Avatar>
            ) : (
              <div className="h-7 w-7 rounded-full border border-dashed border-muted-foreground/50 flex items-center justify-center bg-muted/30">
                <span className="text-[10px] text-muted-foreground">Un</span>
              </div>
            )}
            
            {task.priority && (
              <Badge variant="outline" className={`text-[10px] px-1.5 py-0 h-5 ${getPriorityColor(task.priority)}`}>
                {task.priority}
              </Badge>
            )}
          </div>
          
          {getDueDateDisplay(task.due_date)}
        </div>
      </CardContent>
    </Card>
  );
};

export default TaskCard;