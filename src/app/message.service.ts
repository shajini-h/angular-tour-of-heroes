import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private storageKey = 'app_messages';
  messages: string[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: any) {
    if (isPlatformBrowser(this.platformId)) {
      this.loadMessages();
    }
  }

  add(message: string) {
    this.messages.push(message);
    this.saveMessages();
  }

  clear() {
    this.messages = [];
    this.saveMessages();
  }

  private saveMessages() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.storageKey, JSON.stringify(this.messages));
    }
  }

  private loadMessages() {
    if (isPlatformBrowser(this.platformId)) {
      const stored = localStorage.getItem(this.storageKey);
      this.messages = stored ? JSON.parse(stored) : [];
    }
  }
}