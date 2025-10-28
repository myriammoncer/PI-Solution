import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  services = [
    {
      icon: '💻',
      title: 'Développement Web & Mobile',
      description: 'Sites vitrines, e-commerce, ERP, applications Android/iOS avec les dernières technologies.',
      features: ['Angular, React, Laravel', 'Flutter, React Native', 'Design responsive', 'Performance optimisée']
    },
    {
      icon: '🔧',
      title: 'Accompagnement & Maintenance',
      description: 'Suivi après-vente, corrections, mises à jour et hébergement pour vos projets.',
      features: ['Support 24/7', 'Mises à jour régulières', 'Monitoring', 'Sauvegarde automatique']
    },
    {
      icon: '📈',
      title: 'Marketing Digital',
      description: 'SEO, réseaux sociaux, publicité Meta/Google et stratégie de contenu.',
      features: ['SEO & SEM', 'Réseaux sociaux', 'Publicité ciblée', 'Analytics & reporting']
    }
  ];

  testimonials = [
    {
      name: 'Ahmed Ben Ali',
      company: 'TechStart Tunisie',
      content: 'π Solution a transformé notre vision en une application mobile exceptionnelle. Leur expertise technique et leur approche professionnelle sont remarquables.',
      rating: 5
    },
    {
      name: 'Fatma Khelil',
      company: 'E-commerce Plus',
      content: 'Grâce à leur stratégie marketing digital, notre chiffre d\'affaires a augmenté de 300% en 6 mois. Une équipe à l\'écoute et très compétente.',
      rating: 5
    },
    {
      name: 'Mohamed Trabelsi',
      company: 'Innovation Corp',
      content: 'Leur accompagnement et maintenance sont exemplaires. Nos systèmes fonctionnent parfaitement et nous avons une tranquillité d\'esprit totale.',
      rating: 5
    }
  ];
}
