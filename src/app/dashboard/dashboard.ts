import { Component, OnInit } from '@angular/core';
import { HeroService } from '../hero.service';
import { Hero } from '../hero';
import { NgFor } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HeroSearch } from '../hero-search/hero-search';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
  imports: [NgFor, RouterModule, HeroSearch]
})
export class Dashboard implements OnInit {
  heroes: Hero[] = [];

  constructor(
    private heroService: HeroService,
    private spinner: NgxSpinnerService
  ) { }

  ngOnInit(): void {
    this.getHeroes();
  }

  getHeroes(): void {
    this.spinner.show();
    this.heroService.getHeroes()
      .subscribe(heroes => {
        this.heroes = heroes.slice(1, 5);
        this.spinner.hide();
      });
  }
}
