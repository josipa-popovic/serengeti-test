import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommentWidget } from './comment-widget';

describe('CommentWidget', () => {
  let component: CommentWidget;
  let fixture: ComponentFixture<CommentWidget>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommentWidget]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CommentWidget);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
