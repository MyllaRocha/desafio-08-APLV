import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedePrivada } from './rede-privada';

describe('RedePrivada', () => {
  let component: RedePrivada;
  let fixture: ComponentFixture<RedePrivada>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RedePrivada]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RedePrivada);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
