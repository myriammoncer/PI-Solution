import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  team = [
    {
      name: 'Ahmed Zekri',
      role: 'CEO & Développeur Full-Stack',
      image: 'assets/images/ahmed.png', // DOIT commencer par 'assets/'
      skills: ['Angular', 'Laravel', 'Node.js', 'Leadership'],
      experience: '8 ans',
      description: 'Passionné par l\'innovation technologique et l\'entrepreneuriat. Ahmed dirige l\'équipe avec vision et expertise technique.'
    },
    {
      name: 'Meriam Moncer',
      role: 'Développeuse Mobile',
      image: 'assets/images/meriam.png', // DOIT commencer par 'assets/'
      skills: ['Flutter', 'React Native', 'iOS', 'Android'],
      experience: '6 ans',
      description: 'Spécialiste des applications mobiles cross-platform. Meriam transforme les idées en applications mobiles performantes.'
    },
    {
      name: 'Oussema Ben Achour',
      role: 'Développeur Backend',
      image: 'assets/images/oussema.png', // DOIT commencer par 'assets/'
      skills: ['Laravel', 'Node.js', 'PostgreSQL', 'DevOps'],
      experience: '7 ans',
      description: 'Expert en architecture backend et DevOps. Oussema garantit la performance et la sécurité de nos solutions.'
    },
    {
      name: 'Yessin Mnejja',
      role: 'Marketing Digital',
      image: 'assets/images/yessin.png', // DOIT commencer par 'assets/'
      skills: ['SEO', 'Google Ads', 'Social Media', 'Analytics'],
      experience: '5 ans',
      description: 'Stratège marketing digital avec une approche data-driven. Yessin maximise la visibilité et l\'engagement de nos clients.'
    }
  ];

  values = [
    {
      icon: '🚀',
      title: 'Innovation',
      description: 'Nous adoptons les dernières technologies et méthodologies pour créer des solutions d\'avant-garde.'
    },
    {
      icon: '🤝',
      title: 'Proximité',
      description: 'Une relation de confiance et un accompagnement personnalisé pour chaque client.'
    },
    {
      icon: '🔍',
      title: 'Transparence',
      description: 'Communication claire et suivi régulier de vos projets avec des rapports détaillés.'
    },
    {
      icon: '⚡',
      title: 'Performance',
      description: 'Des solutions optimisées pour des résultats mesurables et durables.'
    }
  ];

  stats = [
    { number: '4', label: 'Années d\'expérience' },
    { number: '50+', label: 'Projets réalisés' },
    { number: '30+', label: 'Clients satisfaits' },
    { number: '100%', label: 'Taux de satisfaction' }
  ];
  
  // Méthode pour gérer les erreurs d'image
  onImageError(event: any): void {
    event.target.src = 'assets/images/default-avatar.png';
  }
}
