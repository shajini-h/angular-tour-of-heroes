import { Component } from '@angular/core';
import { AppRoutingModule } from '../app-routing-module';
import { RouterModule } from '@angular/router';
import { AsyncPipe, CommonModule, NgFor } from '@angular/common';
import { debounceTime, distinct, distinctUntilChanged, Observable, Subject, switchMap } from 'rxjs';
import { HeroService } from '../hero.service';
import { Hero } from '../hero';

@Component({
  selector: 'app-hero-search',
  // standalone: false,
  templateUrl: './hero-search.html',
  styleUrl: './hero-search.scss',
  imports: [RouterModule, CommonModule, AsyncPipe]
})
export class HeroSearch {

  heroes$!: Observable<Hero[]>;
  private searchTerms = new Subject<string>();

  constructor(private heroService: HeroService) {
  }

  search(term: string): void {
    this.searchTerms.next(term);
  }

  ngOnInit(): void {
    this.heroes$ = this.searchTerms.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((term: string) => this.heroService.searchHeroes(term))
    )
  }
}
