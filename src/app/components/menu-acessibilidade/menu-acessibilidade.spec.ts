import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuAcessibilidade } from './menu-acessibilidade';

describe('MenuAcessibilidade', () => {
  let component: MenuAcessibilidade;
  let fixture: ComponentFixture<MenuAcessibilidade>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuAcessibilidade]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuAcessibilidade);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
