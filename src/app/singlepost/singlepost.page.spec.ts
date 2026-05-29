import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SinglepostPage } from './singlepost.page';

describe('SinglepostPage', () => {
  let component: SinglepostPage;
  let fixture: ComponentFixture<SinglepostPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(SinglepostPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
