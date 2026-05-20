import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { TodoDashboardComponent } from './shared/components/todo-dashboard/todo-dashboard.component';
import { TodoFormComponent } from './shared/components/todo-form/todo-form.component';
import { TodoListComponent } from './shared/components/todo-list/todo-list.component';
import { MaterialModule } from "./shared/material/material.module";
import { StudentDashboardComponent } from './shared/components/student-dashboard/student-dashboard.component';
import { StudentTableComponent } from './shared/components/student-table/student-table.component';
import { StudentFormComponent } from './shared/components/student-form/student-form.component';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';


@NgModule({
  declarations: [
    AppComponent, 
    TodoDashboardComponent,
    TodoFormComponent,
    TodoListComponent,
    StudentDashboardComponent,
    StudentTableComponent,
    StudentFormComponent,
    GetConfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
