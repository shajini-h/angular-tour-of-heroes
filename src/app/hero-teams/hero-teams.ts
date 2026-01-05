import { Component } from '@angular/core';
import { Hero } from '../hero';
import { HeroService } from '../hero.service';
import { FormsModule } from '@angular/forms';
import { AddTeamMember } from './add-team-member/add-team-member';
import { CommonModule } from '@angular/common';
import { NgxSpinnerService } from 'ngx-spinner';
import { RouterLink } from '@angular/router';
import { HeroTeam } from './heroTeam';

@Component({
  selector: 'app-hero-teams',
  templateUrl: './hero-teams.html',
  styleUrl: './hero-teams.scss',
  imports: [FormsModule, AddTeamMember, CommonModule, RouterLink]
})
export class HeroTeams {
  constructor(
    private heroService: HeroService,
    private spinner: NgxSpinnerService
) {}

  heroTeam: HeroTeam = new HeroTeam();

  heroes: Hero[] = [];

  availableMembers: Hero[] = [];
  teamMembers: Hero[] = [];

  allTeams: HeroTeam[] = [];  

  getHeroes() : void {
    this.spinner.show();
    this.heroService.getHeroes()
      .subscribe(heroes => {
        this.heroes = heroes;
        this.spinner.hide();
      });
  }

  ngOnInit(): void {
    this.getHeroes();
    this.getTeamDetails();
  }

  getHeroDetails(id: number) : Hero {
    return this.heroes.filter(h => h.id === id)[0];
  }

  updateAvailableMembers(array: Hero[]) {
    this.availableMembers = array.filter(h => {
      return h.id !== this.heroTeam.leaderId && !this.teamMembers.map(m => m.id).includes(h.id);
    });
  }

  onSelectTeamLeader() {
    this.teamMembers = this.teamMembers.filter(m => m.id !== this.heroTeam.leaderId);
    this.updateAvailableMembers(this.heroes);
  }

  addMember(selectedMemberId: number | null) {
    const selectedMember = this.availableMembers.find(member => member.id === selectedMemberId);
    if (selectedMember) this.teamMembers.push(selectedMember);
    this.updateAvailableMembers(this.availableMembers);
  }

  delete(member: Hero) {
    this.teamMembers = this.teamMembers.filter(m => m.id !== member.id);
    this.updateAvailableMembers(this.heroes);
  }

  saveTeam () {
    this.spinner.show();
    this.heroService.addTeam({
      name: this.heroTeam.name,
      leaderId: this.heroTeam.leaderId,
      leader: this.getHeroDetails(this.heroTeam.leaderId!),
      members: this.teamMembers
    } as HeroTeam).subscribe({
      next: (team) => {
        this.spinner.hide();
      },
      error: (err) => {
        this.spinner.hide();
      }
    });

    this.getTeamDetails();
    this.heroTeam.leaderId = 0;
    this.teamMembers = [];
    this.heroTeam.name = '';
  }

  getTeamDetails() {
    this.spinner.show();
    this.heroService.getTeams().subscribe({
      next: (teams) => {
        this.allTeams = teams;
        this.spinner.hide();
      },
      error: (err) => {
        this.spinner.hide();
      }
    });
  }

}
