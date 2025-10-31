import { Component } from '@angular/core';
import { MessageService } from '../message.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-messages',
  // standalone: true,
  templateUrl: './messages.html',
  styleUrl: './messages.scss',
  imports: [CommonModule]
})
export class Messages {
  constructor(public readonly messageService: MessageService) { }

}
