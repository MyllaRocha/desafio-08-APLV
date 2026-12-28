import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContaminacaoCruzada } from './contaminacao-cruzada';

describe('ContaminacaoCruzada', () => {
  let component: ContaminacaoCruzada;
  let fixture: ComponentFixture<ContaminacaoCruzada>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContaminacaoCruzada]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContaminacaoCruzada);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
