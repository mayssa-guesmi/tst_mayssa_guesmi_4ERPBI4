import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { JardinMayssaGuesmiService } from '../../services/jardin-mayssa-guesmi.service';

@Component({
  selector: 'app-ajout-jardin-mayssaguesmi',
  templateUrl: './ajout-jardin-mayssaguesmi.component.html',
  styleUrl: './ajout-jardin-mayssaguesmi.component.css'
})
export class AjoutJardinMayssaguesmiComponent implements OnInit {
  jardinForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private jardinService: JardinMayssaGuesmiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.jardinForm = this.fb.group({
      adresse: ['', [Validators.required, Validators.minLength(5)]],
      surface: ['', [Validators.required, Validators.min(50)]],
      dateEntretien: ['', Validators.required],
      status: [false]
    });
  }

  onSubmit(): void {
    if (this.jardinForm.valid) {
      const jardin = {
        id: '',
        ...this.jardinForm.value,
        dateEntretien: new Date(this.jardinForm.value.dateEntretien)
      };
      this.jardinService.add(jardin).subscribe({
        next: (response) => {
          console.log('Jardin ajouté avec succès', response);
          this.router.navigate(['/list-jardin-mayssaguesmi']);
        },
        error: (error) => {
          console.error('Erreur lors de l\'ajout du jardin', error);
          alert('Erreur: ' + (error.error?.error || 'Impossible d\'ajouter le jardin'));
        }
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/list-jardin-mayssaguesmi']);
  }
}
