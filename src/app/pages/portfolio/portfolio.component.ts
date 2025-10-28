import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.css'
})
export class PortfolioComponent {
  projects = [
    {
      id: 1,
      title: 'E-commerce Platform',
      category: 'Web Development',
      description: 'Plateforme e-commerce complète avec gestion des commandes, paiements sécurisés et interface admin.',
      image: '🛒',
      technologies: ['Angular', 'Laravel', 'MySQL', 'Stripe'],
      features: ['Interface responsive', 'Paiements sécurisés', 'Gestion des stocks', 'Analytics avancés'],
      client: 'TechStart Tunisie',
      duration: '3 mois',
      status: 'Terminé'
    },
    {
      id: 2,
      title: 'Application Mobile de Livraison',
      category: 'Mobile Development',
      description: 'Application mobile cross-platform pour la livraison de repas avec géolocalisation et paiement mobile.',
      image: '🚚',
      technologies: ['Flutter', 'Firebase', 'Google Maps API', 'Stripe'],
      features: ['Géolocalisation temps réel', 'Paiement mobile', 'Notifications push', 'Suivi des commandes'],
      client: 'FoodDelivery Plus',
      duration: '4 mois',
      status: 'Terminé'
    },
    {
      id: 3,
      title: 'ERP Gestion d\'Entreprise',
      category: 'Web Development',
      description: 'Système ERP complet pour la gestion des ressources humaines, comptabilité et inventaire.',
      image: '📊',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
      features: ['Gestion RH', 'Comptabilité', 'Inventaire', 'Rapports détaillés'],
      client: 'Innovation Corp',
      duration: '6 mois',
      status: 'En cours'
    },
    {
      id: 4,
      title: 'Site Vitrine Restaurant',
      category: 'Web Development',
      description: 'Site vitrine moderne avec système de réservation en ligne et menu interactif.',
      image: '🍽️',
      technologies: ['Angular', 'Bootstrap', 'Node.js', 'MongoDB'],
      features: ['Réservation en ligne', 'Menu interactif', 'Galerie photos', 'SEO optimisé'],
      client: 'Restaurant Le Gourmet',
      duration: '2 mois',
      status: 'Terminé'
    },
    {
      id: 5,
      title: 'Application de Fitness',
      category: 'Mobile Development',
      description: 'Application mobile de fitness avec suivi des exercices, nutrition et objectifs personnalisés.',
      image: '💪',
      technologies: ['React Native', 'Firebase', 'HealthKit', 'Stripe'],
      features: ['Suivi des exercices', 'Plan nutritionnel', 'Objectifs personnalisés', 'Communauté'],
      client: 'FitLife Tunisia',
      duration: '5 mois',
      status: 'Terminé'
    },
    {
      id: 6,
      title: 'Plateforme de Formation',
      category: 'Web Development',
      description: 'Plateforme e-learning avec cours en ligne, évaluations et certificats.',
      image: '🎓',
      technologies: ['Vue.js', 'Laravel', 'MySQL', 'AWS'],
      features: ['Cours en ligne', 'Évaluations', 'Certificats', 'Forum communautaire'],
      client: 'EduTech Solutions',
      duration: '4 mois',
      status: 'Terminé'
    }
  ];

  categories = ['Tous', 'Web Development', 'Mobile Development', 'Marketing Digital'];
  selectedCategory = 'Tous';

  filteredProjects = this.projects;

  filterProjects(category: string) {
    this.selectedCategory = category;
    if (category === 'Tous') {
      this.filteredProjects = this.projects;
    } else {
      this.filteredProjects = this.projects.filter(project => project.category === category);
    }
  }
}
