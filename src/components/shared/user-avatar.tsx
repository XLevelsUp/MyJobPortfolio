import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

interface UserAvatarProps {
  name: string;
  image?: string | null;
  className?: string;
}

function getInitials(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export function UserAvatar({ name, image, className }: UserAvatarProps) {
  return (
    <Avatar className={cn(className)}>
      {image && <AvatarImage src={image} alt={name} />}
      <AvatarFallback className="bg-slate-900 text-white font-medium text-sm">
        {getInitials(name)}
      </AvatarFallback>
    </Avatar>
  );
}
