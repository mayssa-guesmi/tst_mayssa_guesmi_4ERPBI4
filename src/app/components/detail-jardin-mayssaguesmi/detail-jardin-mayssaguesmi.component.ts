import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { JardinMayssaGuesmi } from '../../models/jardin-mayssa-guesmi.model';
import { JardinMayssaGuesmiService } from '../../services/jardin-mayssa-guesmi.service';

@Component({
  selector: 'app-detail-jardin-mayssaguesmi',
  templateUrl: './detail-jardin-mayssaguesmi.component.html',
  styleUrl: './detail-jardin-mayssaguesmi.component.css'
})
export class DetailJardinMayssaguesmiComponent implements OnInit {
  jardin?: JardinMayssaGuesmi;

  constructor(
    private jardinService: JardinMayssaGuesmiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.jardinService.getById(id).subscribe({
      next: (jardin) => {
        this.jardin = jardin;
      },
      error: (error) => {
        console.error('Erreur lors du chargement du jardin', error);
        this.router.navigate(['/list-jardin-mayssaguesmi']);
      }
    });
  }

  onBack(): void {
    this.router.navigate(['/list-jardin-mayssaguesmi']);
  }

  onEdit(): void {
    this.router.navigate(['/modifier-jardin-mayssaguesmi', this.jardin?.id]);
  }
}
