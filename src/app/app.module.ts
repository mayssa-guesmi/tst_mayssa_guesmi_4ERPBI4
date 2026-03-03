import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ListJardinMayssaguesmiComponent } from './components/list-jardin-mayssaguesmi/list-jardin-mayssaguesmi.component';
import { AjoutJardinMayssaguesmiComponent } from './components/ajout-jardin-mayssaguesmi/ajout-jardin-mayssaguesmi.component';
import { ModifierJardinMayssaguesmiComponent } from './components/modifier-jardin-mayssaguesmi/modifier-jardin-mayssaguesmi.component';
import { DetailJardinMayssaguesmiComponent } from './components/detail-jardin-mayssaguesmi/detail-jardin-mayssaguesmi.component';

@NgModule({
  declarations: [
    AppComponent,
    ListJardinMayssaguesmiComponent,
    AjoutJardinMayssaguesmiComponent,
    ModifierJardinMayssaguesmiComponent,
    DetailJardinMayssaguesmiComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    CommonModule,
    HttpClientModule
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
