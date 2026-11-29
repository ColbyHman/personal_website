import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Project, ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetailComponent {
  private readonly projectId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('projectId') ?? '')),
    { initialValue: '' }
  );

  readonly project = computed<Project | undefined>(() =>
    this.projectService.getProjectDetails(this.projectId())
  );

  readonly activeSlide = signal(0);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly projectService: ProjectService
  ) {}

  readonly backLink = computed(() =>
    this.project()?.category === 'fun-stuff' ? '/fun-stuff' : '/'
  );

  next(images: string[]): void {
    this.activeSlide.set((this.activeSlide() + 1) % images.length);
  }

  prev(images: string[]): void {
    this.activeSlide.set((this.activeSlide() - 1 + images.length) % images.length);
  }

  goTo(index: number): void {
    this.activeSlide.set(index);
  }
}
