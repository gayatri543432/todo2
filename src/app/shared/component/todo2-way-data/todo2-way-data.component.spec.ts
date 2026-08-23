import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Todo2WayDataComponent } from './todo2-way-data.component';

describe('Todo2WayDataComponent', () => {
  let component: Todo2WayDataComponent;
  let fixture: ComponentFixture<Todo2WayDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Todo2WayDataComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Todo2WayDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
