import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjoutJardinMayssaguesmiComponent } from './ajout-jardin-mayssaguesmi.component';

describe('AjoutJardinMayssaguesmiComponent', () => {
  let component: AjoutJardinMayssaguesmiComponent;
  let fixture: ComponentFixture<AjoutJardinMayssaguesmiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AjoutJardinMayssaguesmiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AjoutJardinMayssaguesmiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
