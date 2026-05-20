import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodos} from '../../models/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
@Input() getTodos !: Array<Itodos>
  @Output() emitRemoveId : EventEmitter<string> = new EventEmitter<string>()
  @Output() emitEditTodo : EventEmitter<Itodos> = new EventEmitter<Itodos>() 
  
  constructor(private _matDialog: MatDialog) { }
  ngOnInit(): void {
  }

  trackByFun(index: number, todo: Itodos){
    return todo.todoId
  }

  onTodoRemove(todoId: string){
    console.log(todoId)
    

    let config = new MatDialogConfig()
    config.width = '400px';
    config.disableClose = true;

   let matDialogRef =  this._matDialog.open(GetConfirmComponent, config)
   matDialogRef.afterClosed().subscribe(getConfirmation => {
    if(getConfirmation === true){
      this.emitRemoveId.emit(todoId)
    }
   })
  }

  onEdit(editTodo: Itodos){
    console.log(editTodo)
    this.emitEditTodo.emit(editTodo)
  }

}