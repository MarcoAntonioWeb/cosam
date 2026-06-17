import { MissingTranslationStrategy, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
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

const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: 'culto', component: CultoComponent },
  { path: 'nossa-historia', component: NossaHistoriaComponent },
  { path: 'lideranca', component: LiderancaComponent },
  { path: 'palavra', component: PalavraComponent },
  { path: 'historia-igreja', component: HistoriaIgrejaComponent },
  { path: 'projeto', component: ProjetoComponent },
  { path: 'missoes', component: MissoesComponent },
  { path: 'renacer', component: RenacerComponent },
  { path: 'departamento', component: DepartamentoComponent },
  { path: 'galeria', component: GaleriaComponent },
  { path: 'colaboradores', component: ColaboradoresComponent },
  { path: 'contribua', component: ContribuaComponent },
  { path: 'ong', component: OngComponent },
  { path: 'fale-conosco', component: FaleConoscoComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
