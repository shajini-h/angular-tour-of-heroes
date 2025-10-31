import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Heroes } from './heroes/heroes';
import { FormsModule } from '@angular/forms';
import { HeroDetail } from './hero-detail/hero-detail';
import { Messages } from './messages/messages';
import { Dashboard } from './dashboard/dashboard';
import { HttpClientModule } from '@angular/common/http';
import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';
import { InMemoryDataService } from './in-memory-data.service';
import { HeroSearch } from './hero-search/hero-search';
import { HeroTeams } from './hero-teams/hero-teams';
import { AddTeamMember } from './hero-teams/add-team-member/add-team-member';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    App,
  ],
  imports: [
    HttpClientModule,
    HttpClientInMemoryWebApiModule.forRoot(
      InMemoryDataService, { dataEncapsulation: false }
    ),
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    CommonModule,
    HeroTeams,
    AddTeamMember,
    Dashboard,
    Heroes,
    HeroDetail,
    Messages,
    HeroSearch,
   
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
