import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostWidget } from './post-widget';

describe('PostWidget', () => {
  let component: PostWidget;
  let fixture: ComponentFixture<PostWidget>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PostWidget]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostWidget);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
