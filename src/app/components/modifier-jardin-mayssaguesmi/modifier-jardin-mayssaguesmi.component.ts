import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { JardinMayssaGuesmiService } from '../../services/jardin-mayssa-guesmi.service';
import { JardinMayssaGuesmi } from '../../models/jardin-mayssa-guesmi.model';

@Component({
  selector: 'app-modifier-jardin-mayssaguesmi',
  templateUrl: './modifier-jardin-mayssaguesmi.component.html',
  styleUrl: './modifier-jardin-mayssaguesmi.component.css'
})
export class ModifierJardinMayssaguesmiComponent implements OnInit {
  jardinForm!: FormGroup;
  jardinId: string = '';

  constructor(
    private fb: FormBuilder,
    private jardinService: JardinMayssaGuesmiService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.jardinId = this.route.snapshot.params['id'];
    
    this.jardinForm = this.fb.group({
      adresse: ['', [Validators.required, Validators.minLength(5)]],
      surface: ['', [Validators.required, Validators.min(50)]],
      dateEntretien: ['', Validators.required],
      status: [false]
    });

    this.jardinService.getById(this.jardinId).subscribe({
      next: (jardin) => {
        const dateStr = new Date(jardin.dateEntretien).toISOString().split('T')[0];
        this.jardinForm.patchValue({
          adresse: jardin.adresse,
          surface: jardin.surface,
          dateEntretien: dateStr,
          status: jardin.status
        });
      },
      error: (error) => {
        console.error('Erreur lors du chargement du jardin', error);
        this.router.navigate(['/list-jardin-mayssaguesmi']);
      }
    });
  }

  onSubmit(): void {
    if (this.jardinForm.valid) {
      const jardin: JardinMayssaGuesmi = {
        id: this.jardinId,
        ...this.jardinForm.value,
        dateEntretien: new Date(this.jardinForm.value.dateEntretien)
      };
      this.jardinService.update(this.jardinId, jardin).subscribe({
        next: () => {
          console.log('Jardin modifié avec succès');
          this.router.navigate(['/list-jardin-mayssaguesmi']);
        },
        error: (error) => {
          console.error('Erreur lors de la modification', error);
          alert('Erreur: ' + (error.error?.error || 'Impossible de modifier le jardin'));
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/list-jardin-mayssaguesmi']);
  }
}
