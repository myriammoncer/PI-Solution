import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
  services = [
    {
      id: 'web-mobile',
      icon: '💻',
      title: 'Développement Web & Mobile',
      subtitle: 'Solutions digitales complètes',
      description: 'Nous créons des applications web et mobiles performantes, évolutives et sécurisées pour répondre à tous vos besoins business.',
      features: [
        'Sites vitrines et e-commerce',
        'Applications web complexes (ERP, CRM)',
        'Applications mobiles iOS et Android',
        'PWA (Progressive Web Apps)',
        'APIs et microservices'
      ],
      technologies: [
        { name: 'Angular', category: 'Frontend' },
        { name: 'React', category: 'Frontend' },
        { name: 'Laravel', category: 'Backend' },
        { name: 'Node.js', category: 'Backend' },
        { name: 'Flutter', category: 'Mobile' },
        { name: 'React Native', category: 'Mobile' }
      ],
      benefits: [
        'Design responsive et moderne',
        'Performance optimisée',
        'Sécurité renforcée',
        'SEO-friendly',
        'Maintenance facilitée'
      ]
    },
    {
      id: 'maintenance',
      icon: '🔧',
      title: 'Accompagnement & Maintenance',
      subtitle: 'Support technique continu',
      description: 'Un accompagnement personnalisé et une maintenance proactive pour garantir la performance et la sécurité de vos solutions.',
      features: [
        'Suivi après-vente 24/7',
        'Corrections et mises à jour',
        'Monitoring et alertes',
        'Hébergement sécurisé',
        'Sauvegardes automatiques'
      ],
      technologies: [
        { name: 'AWS', category: 'Cloud' },
        { name: 'Docker', category: 'DevOps' },
        { name: 'Kubernetes', category: 'DevOps' },
        { name: 'Monitoring', category: 'Tools' },
        { name: 'CI/CD', category: 'DevOps' },
        { name: 'Backup', category: 'Security' }
      ],
      benefits: [
        'Disponibilité 99.9%',
        'Support réactif',
        'Évolutivité garantie',
        'Sécurité renforcée',
        'Coûts maîtrisés'
      ]
    },
    {
      id: 'marketing',
      icon: '📈',
      title: 'Marketing Digital',
      subtitle: 'Stratégie digitale complète',
      description: 'Développez votre présence en ligne et augmentez votre visibilité avec nos stratégies marketing digital personnalisées.',
      features: [
        'SEO et référencement naturel',
        'Publicité Google Ads et Meta',
        'Gestion réseaux sociaux',
        'Stratégie de contenu',
        'Analytics et reporting'
      ],
      technologies: [
        { name: 'Google Analytics', category: 'Analytics' },
        { name: 'Google Ads', category: 'Advertising' },
        { name: 'Meta Ads', category: 'Advertising' },
        { name: 'SEO Tools', category: 'SEO' },
        { name: 'Social Media', category: 'Social' },
        { name: 'Content Management', category: 'Content' }
      ],
      benefits: [
        'Visibilité accrue',
        'ROI mesurable',
        'Audience qualifiée',
        'Branding renforcé',
        'Croissance durable'
      ]
    }
  ];

  processSteps = [
    {
      step: '01',
      title: 'Analyse & Conception',
      description: 'Nous analysons vos besoins et concevons une solution sur mesure adaptée à vos objectifs.'
    },
    {
      step: '02',
      title: 'Développement',
      description: 'Notre équipe développe votre solution en utilisant les meilleures pratiques et technologies.'
    },
    {
      step: '03',
      title: 'Tests & Validation',
      description: 'Nous testons rigoureusement votre solution pour garantir sa qualité et sa performance.'
    },
    {
      step: '04',
      title: 'Déploiement & Support',
      description: 'Nous déployons votre solution et vous accompagnons avec un support continu.'
    }
  ];
}
