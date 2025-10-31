import { Component } from '@angular/core';
import { Hero } from '../hero';
import { HeroService } from '../hero.service';

@Component({
  selector: 'app-hero-teams',
  standalone: false,
  templateUrl: './hero-teams.html',
  styleUrl: './hero-teams.scss',
})
export class HeroTeams {
  constructor(private heroService: HeroService) {}

  teamName: string = '';
  teamLeaderId: number = 0;

  heroes: Hero[] = [];
  showAddMemberSection = false;

  availableMembers: Hero[] = [];
  teamMembers: Hero[] = [];

  getHeroes() : void {
    this.heroService.getHeroes()
      .subscribe(heroes => this.heroes = heroes);
  }

  ngOnInit(): void {
    this.getHeroes();
  }

  onSelectTeamLeader() {
    this.availableMembers = this.heroes.filter(h => h.id !== this.teamLeaderId);
  }

  toggleAddMemberSection() {
    this.showAddMemberSection = !this.showAddMemberSection;
  }

  addMember(selectedMemberId: number) {
    console.log("Add member called in parent");
    const selectedMember = this.availableMembers.find(member => member.id === selectedMemberId);

    if (selectedMember) this.teamMembers.push(selectedMember);
      
    this.availableMembers = this.availableMembers.filter(h => h.id !== selectedMemberId);

    this.showAddMemberSection = false;
  }

  saveTeam () {
    const teamLeaderHero = this.heroes.filter(h => h.id === this.teamLeaderId)
    console.log(
      "saving team: ", this.teamName, 
      " leader: " ,teamLeaderHero, 
      " members: ", this.teamMembers
    );

  }

}
