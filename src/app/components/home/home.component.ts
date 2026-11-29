import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {
  readonly projects = this.projectService.getProjectsByCategory('project');
  readonly funStuff = this.projectService.getProjectsByCategory('fun-stuff');

  constructor(private readonly projectService: ProjectService) {}
}
