import { Component, Input } from '@angular/core';
import { Hero } from '../hero';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { HeroService } from '../hero.service';
import { Location } from '@angular/common';
import { NgxSpinnerService, NgxSpinnerComponent } from 'ngx-spinner';

@Component({
  selector: 'app-hero-detail',
  templateUrl: './hero-detail.html',
  styleUrl: './hero-detail.scss',
  imports: [UpperCasePipe, FormsModule, CommonModule]
})
export class HeroDetail {

  constructor(
    private route: ActivatedRoute,
    private heroService: HeroService,
    private location: Location,
    private spinner: NgxSpinnerService
  ) { }

  @Input() hero: Hero = { id: 0, name: '', age: 0, description: '' };

  ngOnInit(): void {
    this.getHero();
  }

  getHero(): void {
    this.spinner.show();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.heroService.getHero(parseInt(id)).subscribe(hero => {
        this.hero = hero
        this.spinner.hide();
    });
    }
  }

  goBack(): void {
    this.location.back();
  }

  save(): void {
    if (this.hero) {
      this.heroService.updateHero(this.hero).subscribe(() => this.goBack());
    }
  }
}
