import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  contactForm = {
    name: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    budget: '',
    message: ''
  };

  projectTypes = [
    'Site vitrine',
    'E-commerce',
    'Application mobile',
    'ERP/CRM',
    'Marketing digital',
    'Maintenance',
    'Autre'
  ];

  budgetRanges = [
    'Moins de 5 000 DT',
    '5 000 - 10 000 DT',
    '10 000 - 20 000 DT',
    '20 000 - 50 000 DT',
    'Plus de 50 000 DT',
    'À discuter'
  ];

  contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'contact@pisolution.tn',
      link: 'mailto:contact@pisolution.tn'
    },
    {
      icon: '📱',
      title: 'Téléphone',
      value: '+216 XX XXX XXX',
      link: 'tel:+216XXXXXXXX'
    },
    {
      icon: '📍',
      title: 'Adresse',
      value: 'Tunis, Tunisie',
      link: '#'
    },
    {
      icon: '💬',
      title: 'WhatsApp',
      value: '+216 XX XXX XXX',
      link: 'https://wa.me/216XXXXXXXX'
    }
  ];

  socialLinks = [
    {
      name: 'LinkedIn',
      icon: '💼',
      url: '#',
      color: '#0077b5'
    },
    {
      name: 'Facebook',
      icon: '📘',
      url: '#',
      color: '#1877f2'
    },
    {
      name: 'Instagram',
      icon: '📷',
      url: '#',
      color: '#e4405f'
    }
  ];

  onSubmit() {
    if (this.isFormValid()) {
      // Ici vous pouvez ajouter la logique pour envoyer le formulaire
      console.log('Formulaire soumis:', this.contactForm);
      alert('Merci pour votre message ! Nous vous contacterons bientôt.');
      this.resetForm();
    } else {
      alert('Veuillez remplir tous les champs obligatoires.');
    }
  }

  isFormValid(): boolean {
    return !!(this.contactForm.name && this.contactForm.email && this.contactForm.message);
  }

  resetForm() {
    this.contactForm = {
      name: '',
      email: '',
      phone: '',
      company: '',
      projectType: '',
      budget: '',
      message: ''
    };
  }
}
