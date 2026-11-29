import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {
  readonly mobileOpen = signal(false);
  readonly openMenu = signal<'projects' | 'fun-stuff' | null>(null);

  readonly projects = this.projectService.getProjectsByCategory('project');
  readonly funStuff = this.projectService.getProjectsByCategory('fun-stuff');

  constructor(
    private readonly projectService: ProjectService,
    readonly theme: ThemeService
  ) {}

  toggleMobile(): void {
    this.mobileOpen.set(!this.mobileOpen());
  }

  closeMobile(): void {
    this.mobileOpen.set(false);
    this.openMenu.set(null);
  }

  toggleMenu(menu: 'projects' | 'fun-stuff'): void {
    this.openMenu.set(this.openMenu() === menu ? null : menu);
  }
}
