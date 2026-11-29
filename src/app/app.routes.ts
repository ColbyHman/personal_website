import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ProjectDetailComponent } from './components/project-detail/project-detail.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Colby Hillman - Software Engineer' },
  { path: 'about', component: AboutComponent, title: 'About - Colby Hillman' },
  { path: 'projects/:projectId', component: ProjectDetailComponent, title: 'Project - Colby Hillman' },
  { path: 'fun-stuff/:projectId', component: ProjectDetailComponent, title: 'Fun Stuff - Colby Hillman' },
  { path: '**', redirectTo: '' },
];
