import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListJardinMayssaguesmiComponent } from './list-jardin-mayssaguesmi.component';

describe('ListJardinMayssaguesmiComponent', () => {
  let component: ListJardinMayssaguesmiComponent;
  let fixture: ComponentFixture<ListJardinMayssaguesmiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListJardinMayssaguesmiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListJardinMayssaguesmiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
