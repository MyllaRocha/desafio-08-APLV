import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedePublica } from './rede-publica';

describe('RedePublica', () => {
  let component: RedePublica;
  let fixture: ComponentFixture<RedePublica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedePublica]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RedePublica);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
