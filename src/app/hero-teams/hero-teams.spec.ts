import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroTeams } from './hero-teams';

describe('HeroTeams', () => {
  let component: HeroTeams;
  let fixture: ComponentFixture<HeroTeams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HeroTeams]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeroTeams);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
