import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailJardinMayssaguesmiComponent } from './detail-jardin-mayssaguesmi.component';

describe('DetailJardinMayssaguesmiComponent', () => {
  let component: DetailJardinMayssaguesmiComponent;
  let fixture: ComponentFixture<DetailJardinMayssaguesmiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailJardinMayssaguesmiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailJardinMayssaguesmiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
