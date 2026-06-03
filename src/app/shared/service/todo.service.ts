import { Injectable } from '@angular/core';
import { IresTodo, Itodo } from '../models/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

   todoArr:Array<Itodo> = [
  {
    todoId: "T101",
    todoItem: "Learn Angular",
    isActive: true
  },
  {
    todoId: "T102",
    todoItem: "Complete TypeScript Practice",
    isActive: false
  },
  {
    todoId: "T103",
    todoItem: "Build Todo Application",
    isActive: true
  },
  {
    todoId: "T104",
    todoItem: "Prepare for Interview",
    isActive: false
  },
  {
    todoId: "T105",
    todoItem: "Revise JavaScript Concepts",
    isActive: true
  }
];

EditSubObj$:Subject<Itodo>=new Subject();
  constructor() { }

  FetchAlltodo():Observable<Itodo[]>{
    return of(this.todoArr)
  }

  createTodo(todo:Itodo):Observable<IresTodo>{

    this.todoArr.push(todo);
    let res={
      msg:'The todo Is Added succesfully',
      data:todo
    }
    return of(res);
  }

  onremove(id:string):Observable<IresTodo>{
    let getindex=this.todoArr.findIndex(t=>t.todoId===id);
   let removedItem= this.todoArr.splice(getindex,1);
    let res={
      msg:'the todoItem is Removed Succesfully',
      data:removedItem[0]
    }
    return of(res)
  }

  onupdate(todo:Itodo):Observable<IresTodo>{
    let getindex=this.todoArr.findIndex(t=>t.todoId===todo.todoId);
    this.todoArr[getindex]=todo;
    let res={
      msg:'the todoitem is updated succesfully!!!',
      data:todo
    }
    return of(res)
  }
}
