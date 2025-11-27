import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CTargeta } from './c-targeta';

describe('CTargeta', () => {
  let component: CTargeta;
  let fixture: ComponentFixture<CTargeta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CTargeta]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CTargeta);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
