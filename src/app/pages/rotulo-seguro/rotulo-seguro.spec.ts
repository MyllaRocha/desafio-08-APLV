import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RotuloSeguro } from './rotulo-seguro';

describe('RotuloSeguro', () => {
  let component: RotuloSeguro;
  let fixture: ComponentFixture<RotuloSeguro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RotuloSeguro]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RotuloSeguro);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
