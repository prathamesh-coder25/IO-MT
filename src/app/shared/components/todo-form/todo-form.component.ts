import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { Itodos } from '../../models/todo';



@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {
  @ViewChild('todoItem') todoItem !: ElementRef
  @ViewChild('isCompleted') isCompleted !: ElementRef 
  @Output() emitNewTodo: EventEmitter<Itodos> = new EventEmitter<Itodos>()
  @Input() getEditObj !: Itodos
  @Output() emitUpdatedTodo : EventEmitter<Itodos> = new EventEmitter<Itodos>()

  constructor(
    private _todoService: TodoService
  ) { }

  ngOnInit(): void {
   }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(changes);
    if (!!changes['getEditObj'].currentValue) {
      this.isInEditMode = true;
      this.todoItem.nativeElement.value = this.getEditObj.todoItem;
      this.isCompleted.nativeElement.value = this.getEditObj.isCompleted;

    }
  }

  isInEditMode: boolean = false

  onTodoAdd() {
    let todoVal = this.todoItem.nativeElement.value;
    let isCompletedVal = this.isCompleted.nativeElement.value;
    if (todoVal.length > 0 && isCompletedVal.length > 0) {
      let Todo: Itodos = {
        todoItem: this.todoItem.nativeElement.value,
        isCompleted: this.isCompleted.nativeElement.value === 'true' ? true : false,
        todoId: this._todoService.uuid()
      }
      console.log(Todo)
      this.emitNewTodo.emit(Todo)
      this.todoItem.nativeElement.value = ''
      this.isCompleted.nativeElement.value = true
    }

  }

  onTodoUpdate(){
    let todoVal = this.todoItem.nativeElement.value;
    let isCompletedVal = this.isCompleted.nativeElement.value;
    if (todoVal.length > 0 && isCompletedVal.length > 0) {
    let UPDATED_OBJ : Itodos = {
      todoItem : this.todoItem.nativeElement.value,
      isCompleted : this.isCompleted.nativeElement.value,
      todoId : this.getEditObj.todoId
    
    }

    this.emitUpdatedTodo.emit(UPDATED_OBJ)
    this.todoItem.nativeElement.value = ''
    this.isCompleted.nativeElement.value = true
    this.isInEditMode = false
  }
}
}
 