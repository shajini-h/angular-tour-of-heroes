import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Heroes } from './heroes/heroes';
import { App } from './app';
import { Dashboard } from './dashboard/dashboard';
import { HeroDetail } from './hero-detail/hero-detail';
import { HeroTeams } from './hero-teams/hero-teams';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'heroes',
    component: Heroes
  },
  {
    path: 'dashboard',
    component: Dashboard
  },
  {
    path: 'detail/:id',
    component: HeroDetail
  },
  {
    path: 'hero-teams',
    component: HeroTeams
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
