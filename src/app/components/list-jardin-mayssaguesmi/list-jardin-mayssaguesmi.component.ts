import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { JardinMayssaGuesmi } from '../../models/jardin-mayssa-guesmi.model';
import { JardinMayssaGuesmiService } from '../../services/jardin-mayssa-guesmi.service';

@Component({
  selector: 'app-list-jardin-mayssaguesmi',
  templateUrl: './list-jardin-mayssaguesmi.component.html',
  styleUrl: './list-jardin-mayssaguesmi.component.css'
})
export class ListJardinMayssaguesmiComponent implements OnInit {
  jardins: JardinMayssaGuesmi[] = [];

  constructor(
    private jardinService: JardinMayssaGuesmiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadJardins();
  }

  loadJardins(): void {
    this.jardinService.getAll().subscribe({
      next: (jardins) => {
        this.jardins = jardins;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des jardins', error);
        alert('Erreur lors du chargement des jardins');
      }
    });
  }

  onDelete(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce jardin ?')) {
      this.jardinService.delete(id).subscribe({
        next: () => {
          console.log('Jardin supprimé avec succès');
          this.loadJardins();
        },
        error: (error) => {
          console.error('Erreur lors de la suppression', error);
          alert('Erreur lors de la suppression du jardin');
        }
      });
    }
  }

  onView(id: string): void {
    this.router.navigate(['/detail-jardin-mayssaguesmi', id]);
  }

  onEdit(id: string): void {
    this.router.navigate(['/modifier-jardin-mayssaguesmi', id]);
  }

  onAdd(): void {
    this.router.navigate(['/ajout-jardin-mayssaguesmi']);
  }
}
