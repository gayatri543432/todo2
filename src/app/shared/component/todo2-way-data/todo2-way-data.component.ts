import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../model/todo.interface';
import { SnackbarService } from '../snackbar.service';

@Component({
  selector: 'app-todo2-way-data',
  templateUrl: './todo2-way-data.component.html',
  styleUrls: ['./todo2-way-data.component.scss']
})
export class Todo2WayDataComponent implements OnInit {

  todoItem: string = '';
  editID: string = '';
  isInEditMode: boolean = false;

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
    if (this.todoItem) {
      let newObj = {
        todoItem: this.todoItem,
        todoId: Date.now().toString()
      };

      this.todoArr.push(newObj);
      this.todoItem = '';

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
    this.editID = todo.todoId;
    this.todoItem = todo.todoItem;
    this.isInEditMode = true;
  }

 onUpdate() {

  let updateId = this.editID;

  let val = this.todoItem;

  if (val) {

    let updateObj = {
      todoItem: val,
      todoId: updateId
    };

    let getIndex = this.todoArr.findIndex(
      t => t.todoId === updateId
    );

    this.todoArr[getIndex] = updateObj;

    this.todoItem = '';

    this.isInEditMode = false;

    this._snackbarService.openSnackbar('Todo Updated Successfully' );
  }
}
}
