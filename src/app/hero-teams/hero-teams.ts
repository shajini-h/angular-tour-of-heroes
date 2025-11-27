import { Component } from '@angular/core';
import { Hero, Team } from '../hero';
import { HeroService } from '../hero.service';
import { FormsModule } from '@angular/forms';
import { AddTeamMember } from './add-team-member/add-team-member';
import { CommonModule } from '@angular/common';
import { NgxSpinnerService } from 'ngx-spinner';
import { RouterLink } from '@angular/router';
import { ActorFormComponent } from '../actor-form/actor-form';
import { NameEditor } from '../name-editor/name-editor';

@Component({
  selector: 'app-hero-teams',
  templateUrl: './hero-teams.html',
  styleUrl: './hero-teams.scss',
  imports: [FormsModule, AddTeamMember, CommonModule, RouterLink, ActorFormComponent, NameEditor]
})
export class HeroTeams {
  constructor(
    private heroService: HeroService,
    private spinner: NgxSpinnerService
) {}

  teamName: string = '';
  teamLeaderId: number | null = null;

  heroes: Hero[] = [];

  availableMembers: Hero[] = [];
  teamMembers: Hero[] = [];

  allTeams: Team[] = [];  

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

  updateAvailableMembers(array: Hero[]) {
    this.availableMembers = array.filter(h => {
      return h.id !== this.teamLeaderId && !this.teamMembers.map(m => m.id).includes(h.id);
    });
  }

  onSelectTeamLeader() {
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
    const teamLeaderHero = this.heroes.filter(h => h.id === this.teamLeaderId)

    this.spinner.show();
    this.heroService.addTeam({
      name: this.teamName,
      leader: teamLeaderHero[0],
      members: this.teamMembers
    } as Team).subscribe({
      next: (team) => {
        this.spinner.hide();
      },
      error: (err) => {
        this.spinner.hide();
      }
    });

    this.getTeamDetails();
    this.teamLeaderId = 0;
    this.teamMembers = [];
    this.teamName = '';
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
