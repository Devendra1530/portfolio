import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class SkillsComponent {
  skillCategories = [
    {
      name: 'Frontend Development',
      skills: [
        { name: 'Angular / AngularJS', level: 90 },
        { name: 'JavaScript / TypeScript', level: 85 },
        { name: 'HTML5 / CSS3', level: 95 },
        { name: 'jQuery', level: 80 },
        { name: 'Bootstrap', level: 85 }
      ]
    },
    {
      name: 'Backend & Database',
      skills: [
        { name: 'NodeJS', level: 75 },
        { name: 'PHP', level: 70 },
        { name: 'Oracle', level: 75 },
        { name: 'SQLite', level: 80 }
      ]
    },
    {
      name: 'Tools & Version Control',
      skills: [
        { name: 'Git / GitHub / BitBucket', level: 90 },
        { name: 'SVN', level: 85 },
        { name: 'Sonar', level: 80 },
        { name: 'Filezilla', level: 85 }
      ]
    }
  ];
}
