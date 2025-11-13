import { importProvidersFrom, NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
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
import { NgxSpinnerModule } from "ngx-spinner";
import { BrowserAnimationsModule, provideAnimations } from '@angular/platform-browser/animations';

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
    BrowserAnimationsModule,
    NgxSpinnerModule,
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
    provideClientHydration(withEventReplay()),
    importProvidersFrom(NgxSpinnerModule),
    provideAnimations()
  ],
  bootstrap: [App]
})
export class AppModule { }
