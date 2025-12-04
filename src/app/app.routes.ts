import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { About } from './components/about/about';
import { ExperienceComponent } from './components/experience/experience';
import { SkillsComponent } from './components/skills/skills';
import { EducationComponent } from './components/education/education';
import { ContactComponent } from './components/contact/contact';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'about', component: About },
    { path: 'experience', component: ExperienceComponent },
    { path: 'skills', component: SkillsComponent },
    { path: 'education', component: EducationComponent },
    { path: 'contact', component: ContactComponent },
    { path: '**', redirectTo: '' }
];
