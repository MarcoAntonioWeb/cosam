import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import {MatToolbarModule} from '@angular/material/toolbar';
import { HomeComponent } from './presentation/page/home/home.component';
import { CultoComponent } from './presentation/page/culto/culto.component';
import { NossaHistoriaComponent } from './presentation/page/nossa-historia/nossa-historia.component';
import { LiderancaComponent } from './presentation/page/lideranca/lideranca.component';
import { PalavraComponent } from './presentation/page/palavra/palavra.component';
import { HistoriaIgrejaComponent } from './presentation/page/historia-igreja/historia-igreja.component';
import { ProjetoComponent } from './presentation/page/projeto/projeto.component';
import { MissoesComponent } from './presentation/page/missoes/missoes.component';
import { RenacerComponent } from './presentation/page/renacer/renacer.component';
import { DepartamentoComponent } from './presentation/page/departamento/departamento.component';
import { GaleriaComponent } from './presentation/page/galeria/galeria.component';
import { ColaboradoresComponent } from './presentation/page/colaboradores/colaboradores.component';
import { ContribuaComponent } from './presentation/page/contribua/contribua.component';
import { OngComponent } from './presentation/page/ong/ong.component';
import { FaleConoscoComponent } from './presentation/page/fale-conosco/fale-conosco.component';
import { NavbarComponent } from './presentation/components/navbar/navbar.component';
import { CaroucelComponent } from './presentation/components/caroucel/caroucel.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HomeComponent,
    CultoComponent,
    NossaHistoriaComponent,
    LiderancaComponent,
    PalavraComponent,
    HistoriaIgrejaComponent,
    ProjetoComponent,
    MissoesComponent,
    RenacerComponent,
    DepartamentoComponent,
    GaleriaComponent,
    ColaboradoresComponent,
    ContribuaComponent,
    OngComponent,
    FaleConoscoComponent,
    CaroucelComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatSlideToggleModule,
    MatButtonModule,
    MatMenuModule,
    MatToolbarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
