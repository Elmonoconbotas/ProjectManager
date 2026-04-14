import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const AvatarStack = ({ users = [], max = 3 }) => {
  const displayUsers = users.slice(0, max);
  const remaining = users.length - max;

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const colors = [
    'bg-blue-500',
    'bg-emerald-500',
    'bg-purple-500',
    'bg-orange-500',
    'bg-pink-500'
  ];

  return (
    <div className="flex -space-x-2">
      {displayUsers.map((user, index) => (
        <Avatar 
          key={user.id} 
          className="border-2 border-background ring-2 ring-background transition-transform duration-200 hover:scale-110 hover:z-10"
        >
          <AvatarFallback className={`${colors[index % colors.length]} text-white text-xs font-medium`}>
            {getInitials(user.name || user.email)}
          </AvatarFallback>
        </Avatar>
      ))}
      {remaining > 0 && (
        <Avatar className="border-2 border-background ring-2 ring-background">
          <AvatarFallback className="bg-muted text-muted-foreground text-xs font-medium">
            +{remaining}
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
};

export default AvatarStack;