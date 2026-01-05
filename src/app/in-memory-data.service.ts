import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Hero } from './hero';
import { HeroTeam } from './hero-teams/heroTeam';

@Injectable({
  providedIn: 'root'
})
export class InMemoryDataService implements InMemoryDbService{
  createDb() {
    const heroes = [
      { id: 12, name: 'Dr. Nice', age: 45, description: 'A kind and intelligent hero' },
      { id: 13, name: 'Bombasto', age: 38, description: 'A hero with explosive powers' },
      { id: 14, name: 'Celeritas', age: 29, description: 'A super fast hero' },
      { id: 15, name: 'Magneta', age: 34, description: 'A hero with magnetic abilities' },
      { id: 16, name: 'RubberMan', age: 40, description: 'A hero who can stretch his body' },
      { id: 17, name: 'Dynama', age: 31, description: 'A dynamic and energetic hero' },
      { id: 18, name: 'Dr. IQ', age: 50, description: 'A hero with super intelligence' },
      { id: 19, name: 'Magma', age: 45, description: 'A hero with volcanic powers' },
      { id: 20, name: 'Tornado', age: 36, description: 'A hero who can control winds' }
    ];

    const teams: HeroTeam[] = [];
    return {heroes, teams};
  }

  genId(collection: any[], collectionName: string): number {
    if (collectionName === 'heroes') {
      return this.genHeroId(collection as Hero[]);
    } else if (collectionName === 'teams') {
      return this.genTeamId(collection as HeroTeam[]);
    }
    return 0;
  }

  genHeroId(heroes: Hero[]): number {
    return heroes.length > 0 ? Math.max(...heroes.map(hero => hero.id)) + 1 : 11;
  }

  genTeamId(teams: HeroTeam[]): number {
    return teams.length > 0 ? Math.max(...teams.map(team => team.id)) + 1 : 0;
  }
}
