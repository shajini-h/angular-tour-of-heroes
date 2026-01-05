import { Component, EventEmitter, input, Output } from '@angular/core';
import { Hero } from '../../hero';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-team-member',
  templateUrl: './add-team-member.html',
  styleUrl: './add-team-member.scss',
  imports: [FormsModule, CommonModule]
})
export class AddTeamMember {
  availableMembers = input<Hero[]>([]);
  selectedMemberId : number | null = null;

  @Output() addMemberClicked = new EventEmitter<number | null>();


  addMember() {
    console.log("Add member called in child");
    this.addMemberClicked.emit(this.selectedMemberId);
  }
}
