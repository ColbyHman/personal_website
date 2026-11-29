import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  readonly skillGroups = [
    { label: 'Languages', skills: ['Python', 'TypeScript/JavaScript', 'Go', 'Java', 'C#', 'HTML/CSS'] },
    { label: 'Web', skills: ['Angular', 'React', 'Next.js', 'Node.js', 'Vue.js'] },
    { label: 'Data', skills: ['PostgreSQL', 'MongoDB', 'DynamoDB', 'SQLite'] },
    { label: 'Infra', skills: ['Docker', 'Kubernetes'] },
    { label: 'Cloud', skills: ['AWS', 'Azure DevOps'] },
  ];

  readonly experience = [
    {
      role: 'Senior Software Engineer, DevOps',
      org: 'Prudential Financial',
      period: 'Jul 2026 – Present',
      note: 'Promoted from Software Engineer, DevOps in July 2026.',
    },
    {
      role: 'Software Engineer, DevOps',
      org: 'Prudential Financial',
      period: 'Sep 2024 – Jul 2026',
    },
    {
      role: 'Software Engineer',
      org: 'ConnectiveRx',
      period: 'May 2021 – Aug 2024',
    },
  ];

  readonly sideRoles = [
    {
      role: 'Technical Director',
      org: 'Grace United Methodist Church',
      period: 'Mar 2024 – Present',
    },
  ];
}
