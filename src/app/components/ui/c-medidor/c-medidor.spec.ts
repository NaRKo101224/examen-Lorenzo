import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CMedidor } from './c-medidor';

describe('CMedidor', () => {
  let component: CMedidor;
  let fixture: ComponentFixture<CMedidor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CMedidor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CMedidor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
