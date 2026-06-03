import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../service/todo.service';
import { Itodo } from '../../models/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
todoArr:Array<Itodo>=[];
  constructor(private todoService:TodoService,
    private _matdialog:MatDialog,
    private _matsnackbar:SnackbarService
  ) { }

  ngOnInit(): void {
   this.fetchAlltodo();
  }

  trackbyFun(index:number,todo:Itodo){
    return todo.todoId;
  }

  fetchAlltodo(){
    this.todoService.FetchAlltodo().subscribe({
      next:data=>{
        this.todoArr=data;
      }
    })
  }

  onRemove(id:string){
    let config=new MatDialogConfig();
    config.width='450px';
    config.disableClose=true;
    config.data='Are you sure?you want to remove it!!!'
    let getconfirm=this._matdialog.open(GetconfirmComponent,config);
    getconfirm.afterClosed().subscribe({
      next:data=>{
        if(data){
        this.todoService.onremove(data).subscribe({
          next:data=>{
            this._matsnackbar.openSncakbar(data.msg);
          },
          error:err=>{
             this._matsnackbar.openSncakbar(err.msg);
          }
        })
        }
      }
    })
  }

  onEdit(todo:Itodo){
   this.todoService.EditSubObj$.next(todo);
  }
}
