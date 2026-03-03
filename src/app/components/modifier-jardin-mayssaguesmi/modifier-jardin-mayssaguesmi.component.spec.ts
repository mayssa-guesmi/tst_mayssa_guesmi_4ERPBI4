import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifierJardinMayssaguesmiComponent } from './modifier-jardin-mayssaguesmi.component';

describe('ModifierJardinMayssaguesmiComponent', () => {
  let component: ModifierJardinMayssaguesmiComponent;
  let fixture: ComponentFixture<ModifierJardinMayssaguesmiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModifierJardinMayssaguesmiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModifierJardinMayssaguesmiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
