import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Aplv } from './aplv';

describe('Aplv', () => {
  let component: Aplv;
  let fixture: ComponentFixture<Aplv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Aplv]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Aplv);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
