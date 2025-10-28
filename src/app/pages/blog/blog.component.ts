import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent {
  blogPosts = [
    {
      id: 1,
      title: 'Pourquoi chaque PME a besoin d\'un site web responsive',
      excerpt: 'Dans l\'ère du digital, avoir un site web responsive n\'est plus un luxe mais une nécessité pour toute PME qui souhaite prospérer.',
      content: 'Un site web responsive s\'adapte automatiquement à tous les écrans, offrant une expérience utilisateur optimale sur mobile, tablette et desktop...',
      author: 'Ahmed Ben Ali',
      date: '2024-01-15',
      category: 'Web Development',
      readTime: '5 min',
      image: '📱',
      tags: ['Responsive Design', 'PME', 'UX/UI']
    },
    {
      id: 2,
      title: '5 erreurs à éviter lors du lancement de votre app mobile',
      excerpt: 'Découvrez les erreurs les plus courantes lors du développement d\'applications mobiles et comment les éviter.',
      content: 'Le développement d\'applications mobiles peut être complexe. Voici les 5 erreurs les plus courantes que nous observons...',
      author: 'Fatma Khelil',
      date: '2024-01-10',
      category: 'Mobile Development',
      readTime: '7 min',
      image: '📲',
      tags: ['Mobile App', 'Développement', 'Conseils']
    },
    {
      id: 3,
      title: 'Les avantages du marketing digital pour les startups tunisiennes',
      excerpt: 'Le marketing digital offre des opportunités uniques pour les startups tunisiennes de se développer rapidement et efficacement.',
      content: 'Le marketing digital transforme la façon dont les startups tunisiennes atteignent leurs clients. Voici pourquoi...',
      author: 'Amina Sassi',
      date: '2024-01-05',
      category: 'Marketing Digital',
      readTime: '6 min',
      image: '📈',
      tags: ['Marketing Digital', 'Startups', 'Tunisie']
    },
    {
      id: 4,
      title: 'Angular vs React : Quel framework choisir en 2024 ?',
      excerpt: 'Comparaison détaillée entre Angular et React pour vous aider à choisir le bon framework pour votre projet.',
      content: 'Le choix entre Angular et React peut être délicat. Voici une comparaison complète pour vous aider à décider...',
      author: 'Mohamed Trabelsi',
      date: '2024-01-01',
      category: 'Web Development',
      readTime: '8 min',
      image: '⚡',
      tags: ['Angular', 'React', 'JavaScript', 'Framework']
    },
    {
      id: 5,
      title: 'SEO pour les entreprises tunisiennes : Guide complet',
      excerpt: 'Optimisez votre visibilité en ligne avec notre guide SEO adapté au marché tunisien.',
      content: 'Le SEO est crucial pour la visibilité en ligne. Voici un guide complet adapté au marché tunisien...',
      author: 'Amina Sassi',
      date: '2023-12-28',
      category: 'Marketing Digital',
      readTime: '10 min',
      image: '🔍',
      tags: ['SEO', 'Référencement', 'Tunisie']
    },
    {
      id: 6,
      title: 'Flutter vs React Native : Lequel choisir pour votre app ?',
      excerpt: 'Comparaison entre Flutter et React Native pour le développement d\'applications mobiles cross-platform.',
      content: 'Flutter et React Native sont deux excellents choix pour le développement mobile. Voici comment choisir...',
      author: 'Fatma Khelil',
      date: '2023-12-25',
      category: 'Mobile Development',
      readTime: '9 min',
      image: '🚀',
      tags: ['Flutter', 'React Native', 'Mobile', 'Cross-platform']
    }
  ];

  categories = ['Tous', 'Web Development', 'Mobile Development', 'Marketing Digital'];
  selectedCategory = 'Tous';

  filteredPosts = this.blogPosts;

  filterPosts(category: string) {
    this.selectedCategory = category;
    if (category === 'Tous') {
      this.filteredPosts = this.blogPosts;
    } else {
      this.filteredPosts = this.blogPosts.filter(post => post.category === category);
    }
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
