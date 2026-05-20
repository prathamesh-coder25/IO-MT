import { Component, OnInit } from '@angular/core';
import { Itodos } from '../../models/todo';
import { SnackBarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
 
  todosArr = [
    {
      todoItem: 'JS',
      todoId: '123',
      isCompleted: true
    },
     {
      todoItem: 'Angular',
      todoId: '124',
      isCompleted: false
    },
     {
      todoItem: 'NodeJS',
      todoId: '125',
      isCompleted: true
    }
  ]


constructor(
   private _snackBar : SnackBarService
) { }


ngOnInit(): void {
   
  }
   editTodoObj !: Itodos

  getNewTodo(Todo: Itodos) {
    this.todosArr.push(Todo)
    this._snackBar.openSnackBar(`The new Todo Item ${Todo.todoItem} added Successfully !!!`)
  }

  getRemoveId(todoId: string) {
    let getIndex = this.todosArr.findIndex(t => t.todoId === todoId)
    let removeItem = this.todosArr.splice(getIndex, 1)
    console.log(removeItem)
    this._snackBar.openSnackBar(`The Todo Item ${removeItem[0].todoItem} removed successfully !!!`)
  }

  getEditTodo(editTodo: Itodos) {
    console.log(editTodo)
    this.editTodoObj = editTodo
  }

  getUpdatdTodo(updatedTodo: Itodos) {
    let getIndex = this.todosArr.findIndex(t => t.todoId === updatedTodo.todoId)
    this.todosArr[getIndex] = updatedTodo;
    this._snackBar.openSnackBar(`The Todo Item ${updatedTodo.todoItem} updated successfully !!!`)
  }

}