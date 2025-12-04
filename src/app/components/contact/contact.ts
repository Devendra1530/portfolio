import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  imports: [CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent {
  currentYear = new Date().getFullYear();

  onSubmit(event: Event) {
    event.preventDefault();
    // Here you would typically handle form submission
    console.log('Form submitted');
    alert('Thank you for your message! I will get back to you soon.');
    (event.target as HTMLFormElement).reset();
  }
}
