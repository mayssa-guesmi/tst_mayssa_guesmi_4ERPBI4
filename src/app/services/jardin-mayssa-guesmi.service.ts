import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { JardinMayssaGuesmi } from '../models/jardin-mayssa-guesmi.model';

@Injectable({
  providedIn: 'root'
})
export class JardinMayssaGuesmiService {
  private apiUrl = 'http://localhost:3000/jardins';

  constructor(private http: HttpClient) { }

  getAll(): Observable<JardinMayssaGuesmi[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(jardins => jardins.map(jardin => ({
        id: jardin.id.toString(),
        adresse: jardin.adresse,
        surface: parseFloat(jardin.surface),
        dateEntretien: jardin.dateEntretien ? new Date(jardin.dateEntretien) : new Date(),
        status: Boolean(jardin.statut)
      })))
    );
  }

  getById(id: string): Observable<JardinMayssaGuesmi> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(response => ({
        id: response.jardin.id.toString(),
        adresse: response.jardin.adresse,
        surface: response.jardin.surface,
        dateEntretien: new Date(response.jardin.dateEntretien),
        status: Boolean(response.jardin.statut)
      }))
    );
  }

  add(jardin: JardinMayssaGuesmi): Observable<any> {
    const payload = {
      adresse: jardin.adresse,
      surface: jardin.surface,
      dateEntretien: this.formatDate(jardin.dateEntretien),
      statut: jardin.status ? 1 : 0
    };
    return this.http.post(this.apiUrl, payload);
  }

  update(id: string, jardin: JardinMayssaGuesmi): Observable<any> {
    const payload = {
      adresse: jardin.adresse,
      surface: jardin.surface,
      dateEntretien: this.formatDate(jardin.dateEntretien),
      statut: jardin.status ? 1 : 0
    };
    return this.http.put(`${this.apiUrl}/${id}`, payload);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  private formatDate(date: Date | string): string {
    if (date instanceof Date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    }
    return String(date);
  }
}
