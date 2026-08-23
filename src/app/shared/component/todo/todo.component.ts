import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Itodo } from '../../model/todo.interface';
import { SnackbarService } from '../snackbar.service';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {

  editTodo: string = '';
  isInEditMode: boolean = false;

  @ViewChild('todoItem') todoItem!: ElementRef;

  todoArr: Array<Itodo> = [
    {
      todoItem: 'javaScript',
      todoId: '123'
    },
    {
      todoItem: 'Angular',
      todoId: '124'
    },
    {
      todoItem: 'node',
      todoId: '133'
    }
  ];

  constructor(
    private _snackbarService: SnackbarService
  ) {}

  ngOnInit(): void {}

  trackById(index: number, todo: Itodo) {
    return todo.todoId;
  }


  onSubmit() {
    let val = this.todoItem.nativeElement.value;
    if (val) {

      let newObj = {
        todoItem: val,
        todoId: Date.now().toString()
      };

      this.todoArr.push(newObj);

      this.todoItem.nativeElement.value = '';

      this._snackbarService.openSnackbar(
        'Todo Added Successfully'
      );
    }
  }


  onRemove(id: string) {

    let getConfirm = confirm(
      `Are you sure you want to Remove todo with Id ${id}`
    );

    if (getConfirm) {

      let getIndex = this.todoArr.findIndex(
        t => t.todoId === id
      );

      this.todoArr.splice(getIndex, 1);

      this._snackbarService.openSnackbar(
        'Todo Removed Successfully'
      );
    }
  }


  onEdit(todo: Itodo) {
    this.editTodo = todo.todoId;
    this.todoItem.nativeElement.value = todo.todoItem;

    this.isInEditMode = true;
  }

  onUpdate() {
    let updateId = this.editTodo;

    let val = this.todoItem.nativeElement.value;

    if (val) {
      let updateObj = {
        todoItem: val,
        todoId: updateId
      };

      let getIndex = this.todoArr.findIndex(
        t => t.todoId === updateId
      );

      this.todoArr[getIndex] = updateObj;

      this.todoItem.nativeElement.value = '';

      this.isInEditMode = false;

      this._snackbarService.openSnackbar(
        'Todo Updated Successfully'
      );
    }
  }
}