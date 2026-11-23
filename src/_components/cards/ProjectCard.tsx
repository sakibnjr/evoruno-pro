import type { ProjectItem } from '@/data/landing';
import { ProjectPreviewArtwork } from '@/_components/cards/ProjectPreviewArtwork';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: ProjectItem;
  highlighted?: boolean;
}

export function ProjectCard({ project, highlighted = false }: ProjectCardProps) {
  return (
    <article className="group flex flex-col">
      <div
        className={cn(
          'relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-light-border card-shadow-light transition-[transform,border-color,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:border-primary/35',
          highlighted && 'ring-2 ring-primary/40'
        )}
      >
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <ProjectPreviewArtwork project={project} />
        </div>
      </div>

      <h3 className="mt-4 font-display text-sm font-semibold text-light-section-text transition-colors duration-150 group-hover:text-primary">
        {project.title}
      </h3>
      <p className="mt-0.5 text-[13px] text-light-muted">{project.category}</p>
    </article>
  );
}
