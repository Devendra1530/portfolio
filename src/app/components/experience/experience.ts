import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class ExperienceComponent {
  experiences = [
    {
      company: 'Capgemini Technology Services India Limited',
      duration: 'Nov 2021 – Feb 2025',
      current: false,
      projects: [
        {
          title: 'Auto Club Group',
          technologies: ['Angular 17+', 'Ionic Angular', 'HTML', 'CSS3', 'NodeJS', 'AWS'],
          description: 'The Company provides insurance, travel, maintenance and repair, auto loan and related services. This project includes services like Auto Quote, Home Quote and Self-service.',
          responsibilities: [
            'Created Reusable Components and imported into existing projects like MyAccount.',
            'Migrated ACG application from Node 16 to 20v and Angular 15 to 17v.',
            'Created Meemic My-Account Web pages using Ionic Angular and with AWS NodeJS API.',
            'Used Git Hub and Bit Bucket for collaborating with teams.'
          ]
        }
      ]
    },
    {
      company: 'American Automobile Association (AAA)',
      duration: 'Previous',
      current: false,
      projects: [
        {
          title: 'CMC',
          technologies: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery', 'AngularJS'],
          description: 'Modernization program for AAA implementing Guidewire PolicyCenter, BillingCenter, ClaimCenter, and Digital portal for Personal Auto, Home Owners, and other LOBs.',
          responsibilities: [
            'Involved in developing Change Requests as per guidelines.',
            'Analyzing code and fixing screen reader accessibility issues (WCAG 2.0).',
            'Responsible for design decisions, code review, and management.',
            'Implemented source code and managed SVN repository check-ins.'
          ]
        }
      ]
    },
    {
      company: 'Farmers Insurance',
      duration: 'Previous',
      current: false,
      projects: [
        {
          title: 'ADA Compliance Fixes',
          technologies: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'jQuery'],
          description: 'Incorporating accessibility for 21st Century Insurance Application to enable blind or vision impaired people to access applications.',
          responsibilities: [
            'Involved in developing the entire application as per accessibility guidelines.',
            'Analyzing code and fixing screen reader accessibility issues.',
            'Followed Web Accessibility Guidelines (WCAG) while coding.'
          ]
        }
      ]
    }
  ];
}
