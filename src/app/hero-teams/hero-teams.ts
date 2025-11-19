import { Component } from '@angular/core';
import { Hero, Team } from '../hero';
import { HeroService } from '../hero.service';
import { FormsModule } from '@angular/forms';
import { AddTeamMember } from './add-team-member/add-team-member';
import { CommonModule } from '@angular/common';
import { NgxSpinnerService } from 'ngx-spinner';
import { RouterLink } from '@angular/router';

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

  teamName: string = '';
  teamLeaderId: number = 0;

  heroes: Hero[] = [];
  showAddMemberSection = false;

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
    // this.getTeamDetails();
  }

  onSelectTeamLeader() {
    this.availableMembers = this.heroes.filter(h => {
      return h.id !== this.teamLeaderId && !this.teamMembers.map(m => m.id).includes(h.id);
    });

    console.log("Available members updated: ", this.availableMembers);
  }

  toggleAddMemberSection() {
    this.showAddMemberSection = !this.showAddMemberSection;
  }

  addMember(selectedMemberId: number) {
    console.log("Add member called in parent");
    const selectedMember = this.availableMembers.find(member => member.id === selectedMemberId);

    if (selectedMember) this.teamMembers.push(selectedMember);
      
    this.availableMembers = this.availableMembers.filter(h => {
      return h.id !== this.teamLeaderId && !this.teamMembers.map(m => m.id).includes(h.id);
    });

    this.teamMembers.map(m => m.id)

    this.showAddMemberSection = false;
  }

  delete(member: Hero) {
    this.teamMembers = this.teamMembers.filter(m => m.id !== member.id);
    this.availableMembers = this.heroes.filter(h => {
      return h.id !== this.teamLeaderId && !this.teamMembers.map(m => m.id).includes(h.id);
    });
  }

  saveTeam () {
    const teamLeaderHero = this.heroes.filter(h => h.id === this.teamLeaderId)
    console.log(
      "saving team: ", this.teamName, 
      " leader: " ,teamLeaderHero, 
      " members: ", this.teamMembers
    );

    this.heroService.addTeam({
      // id: 0,
      name: this.teamName,
      leader: teamLeaderHero[0],
      members: this.teamMembers
    } as Team).subscribe({
      next: (team) => {
        console.log("Team added successfully: ", team);
      },
      error: (err) => {
        console.error("Error adding team: ", err);
      }
    });
    this.getTeamDetails();
    this.teamLeaderId = 0;
    this.teamMembers = [];
    this.teamName = '';
  }

  getTeamDetails() {
    this.heroService.getTeams().subscribe({
      next: (teams) => {
        console.log("Fetched teams: ", teams);
        this.allTeams = teams;
      },
      error: (err) => {
        console.error("Error fetching teams: ", err);
      }
    });
  }

}
