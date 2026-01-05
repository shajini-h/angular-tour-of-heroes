import { Component, Input } from '@angular/core';
import { Hero } from '../hero';
import { CommonModule, UpperCasePipe } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { HeroService } from '../hero.service';
import { Location } from '@angular/common';
import { NgxSpinnerService, NgxSpinnerComponent } from 'ngx-spinner';

@Component({
  selector: 'app-hero-detail',
  templateUrl: './hero-detail.html',
  styleUrl: './hero-detail.scss',
  imports: [UpperCasePipe, FormsModule, CommonModule, ReactiveFormsModule]
})
export class HeroDetail {

  constructor(
    private route: ActivatedRoute,
    private heroService: HeroService,
    private location: Location,
    private spinner: NgxSpinnerService
  ) { }

  @Input() hero: Hero = { id: 0, name: '', age: 0, description: '' };

  profileForm = new FormGroup({
    name: new FormControl(''),
    age: new FormControl(''),
    description: new FormControl('')
  })

  ngOnInit(): void {
    this.getHero();
  }

  upadteDetails() {
    this.profileForm.get('name')?.setValue(this.hero.name);
    this.profileForm.get('age')?.setValue(this.hero.age.toString());
    this.profileForm.get('description')?.setValue(this.hero.description || '');
  }

  getHero(): void {
    this.spinner.show();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.heroService.getHero(parseInt(id)).subscribe(hero => {
        this.hero = hero
        this.spinner.hide();
        this.upadteDetails();
    });
    }
  }

  goBack(): void {
    this.location.back();
  }

  save(): void {
    if (this.hero) {
      this.hero.name = this.profileForm.get('name')?.value || '';
      this.hero.age = parseInt(this.profileForm.get('age')?.value || '0', 10);
      this.hero.description = this.profileForm.get('description')?.value || '';
      
      this.heroService.updateHero(this.hero).subscribe(() => this.goBack());
    }
  }
}
