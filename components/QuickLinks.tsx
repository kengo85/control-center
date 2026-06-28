import { Server, GitBranch, Cloud, MessageSquare, Cpu, Link2 } from 'lucide-react';
import type { ComponentType } from 'react';
import type { QuickLink } from '@/lib/types';

interface QuickLinksProps {
  links: QuickLink[];
}

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  server: Server,
  github: GitBranch,
  cloud: Cloud,
  message: MessageSquare,
  cpu: Cpu,
};

export default function QuickLinks({ links }: QuickLinksProps) {
  if (links.length === 0) return null;
  return (
    <section className="flex flex-wrap gap-3">
      {links.map((link) => {
        const Icon = ICONS[link.icon] ?? Link2;
        return (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm text-gray-200 shadow-lg hover:bg-gray-800 hover:text-cyan-400"
          >
            <Icon className="h-4 w-4" />
            {link.label}
          </a>
        );
      })}
    </section>
  );
}
