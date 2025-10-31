import { Component, EventEmitter, input, Output } from '@angular/core';
import { Hero } from '../../hero';

@Component({
  selector: 'app-add-team-member',
  standalone: false,
  templateUrl: './add-team-member.html',
  styleUrl: './add-team-member.scss',
})
export class AddTeamMember {
  availableMembers = input<Hero[]>([]);
  selectedMemberId : number = 0;

  @Output() addMemberClicked = new EventEmitter<number>();
  

  addMember() {
    console.log("Add member called in child");
    this.addMemberClicked.emit(this.selectedMemberId);
  }
}
