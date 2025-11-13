import { Component, OnInit } from '@angular/core';
import { Hero } from '../hero';
import { NgFor, NgIf, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeroService } from '../hero.service';
import { MessageService } from '../message.service';
import { RouterModule } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-heroes',
  templateUrl: './heroes.html',
  styleUrl: './heroes.scss',
  imports: [NgFor, FormsModule, RouterModule]
})
export class Heroes implements OnInit{

  constructor(
    private readonly heroService: HeroService, 
    private readonly messageService: MessageService,
    private spinner: NgxSpinnerService
  ) {}

  hero: Hero = { id: 1, name: 'Windstorm', age: 64, description: 'A powerful storm hero' };
  heroes: Hero[] = [];

  // selectedHero?: Hero;

  // onSelect(hero: Hero): void {
  //   this.selectedHero = hero;
  //   this.messageService.add(`HeroesComponent: Selected hero id=${hero.id}`);
  // }

  getHeroes(): void {
    this.spinner.show();
    this.heroService.getHeroes().subscribe(heroes => {
      this.heroes = heroes;
      this.spinner.hide();
    });
  }

  ngOnInit(): void {
    this.getHeroes();
  }

  add(name: string): void {
    name = name.trim();
    if (!name) { return; }
    this.heroService.addHero({ name } as Hero).subscribe(hero => {
      this.heroes.push(hero);
    });
  }

  delete(hero: Hero): void {
    this.heroService.deleteHero(hero.id).subscribe(() => {
      this.heroes = this.heroes.filter(h => h !== hero);
    })
  }
}
