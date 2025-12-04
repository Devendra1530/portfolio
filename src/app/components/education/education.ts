import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-education',
  imports: [CommonModule],
  templateUrl: './education.html',
  styleUrl: './education.scss'
})
export class EducationComponent {
  education = [
    {
      degree: 'B-Tech in Computer Science and Engineering',
      institution: 'Andhra University',
      location: 'India',
      year: 'May 2013',
      grade: 'First Class'
    },
    {
      degree: 'Higher School Certificate (HSC)',
      institution: 'Chaitanya Jr college',
      location: 'Kakinada, Andhra Pradesh, India',
      year: 'Apr 2009'
    },
    {
      degree: 'Secondary School Certificate (SSC)',
      institution: 'Sri Balaji Convent High School',
      location: 'India',
      year: 'Apr 2007'
    }
  ];
}
