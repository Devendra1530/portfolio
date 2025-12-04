import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HeroComponent } from '../hero/hero';
import { About } from '../about/about';
import { ExperienceComponent } from '../experience/experience';
import { SkillsComponent } from '../skills/skills';
import { EducationComponent } from '../education/education';
import { ContactComponent } from '../contact/contact';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    HeroComponent,
    About,
    ExperienceComponent,
    SkillsComponent,
    EducationComponent,
    ContactComponent
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent { }
