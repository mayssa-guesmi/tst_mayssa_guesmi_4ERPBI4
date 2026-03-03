import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListJardinMayssaguesmiComponent } from './components/list-jardin-mayssaguesmi/list-jardin-mayssaguesmi.component';
import { AjoutJardinMayssaguesmiComponent } from './components/ajout-jardin-mayssaguesmi/ajout-jardin-mayssaguesmi.component';
import { ModifierJardinMayssaguesmiComponent } from './components/modifier-jardin-mayssaguesmi/modifier-jardin-mayssaguesmi.component';
import { DetailJardinMayssaguesmiComponent } from './components/detail-jardin-mayssaguesmi/detail-jardin-mayssaguesmi.component';

const routes: Routes = [
  { path: '', redirectTo: '/list-jardin-mayssaguesmi', pathMatch: 'full' },
  { path: 'list-jardin-mayssaguesmi', component: ListJardinMayssaguesmiComponent },
  { path: 'ajout-jardin-mayssaguesmi', component: AjoutJardinMayssaguesmiComponent },
  { path: 'modifier-jardin-mayssaguesmi/:id', component: ModifierJardinMayssaguesmiComponent },
  { path: 'detail-jardin-mayssaguesmi/:id', component: DetailJardinMayssaguesmiComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
