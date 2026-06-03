import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../models/todo';
import { TodoService } from '../../service/todo.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
isInEDitMode:boolean=false;

@ViewChild('todoForm')todoForm!:NgForm
  constructor(private todoService:TodoService,
    private _matSncakbar:SnackbarService
  ) { }

  editObj!:Itodo
  ngOnInit(): void {
    this.onedit();
  }

  todoAdd(){
    if(this.todoForm.valid){
    let newOnj:Itodo={
     ...this.todoForm.value,
     todoId:Date.now().toString()
    }
    this.todoForm.reset();
    this.todoService.createTodo(newOnj).subscribe({
      next:data=>{
        this._matSncakbar.openSncakbar(data.msg)
      },
      error:err=>{
        this._matSncakbar.openSncakbar(err.msg)
      }
    })
  }
  }

  onedit(){
    this.todoService.EditSubObj$.subscribe({
      next:data=>{
        this.isInEDitMode=true;
        this.editObj=data;
        this.todoForm.form.patchValue(this.editObj);
      }
    })
  }

  onupdate(){
    if(this.todoForm.valid){
    let Updated_obj:Itodo={
      ...this.todoForm.value,
      todoId:this.editObj.todoId
    }
    this.isInEDitMode=false;
    this.todoForm.reset();
    this.todoService.onupdate(Updated_obj).subscribe({
      next:data=>{
        this._matSncakbar.openSncakbar(data.msg);
      },
      error:err=>{
        this._matSncakbar.openSncakbar(err.msg);
      }
    })
  }
  }

  
}
