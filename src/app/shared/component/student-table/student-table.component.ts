import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../models/student';
import { StudentService } from '../../service/student.service';
import { SnackbarService } from '../../service/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {

  StdArr:Array<Istudent>=[];
  constructor(private studentService:StudentService,
    private _matsnackbarservice:SnackbarService,
    private _matdialog:MatDialog
  ) { }

  ngOnInit(): void {
    this.fechStdAll();
  }

  trackByfun(index:number,student:Istudent){
    return student.stdid;
  }

fechStdAll(){
  this.studentService.fetchAllstd().subscribe({
    next:data=>{
      this.StdArr=data;
    }
  })
}

onRemove(id:string){
  let config= new MatDialogConfig();
  config.width='450px';
  config.disableClose=true;
  config.data='Arev you sure ?You want to Remove it!!!'
 let getconfirm=this._matdialog.open(GetconfirmComponent,config);
 getconfirm.afterClosed().subscribe({
  next:data=>{
    this.studentService.onRemove(data).subscribe({
      next:data=>{
        this._matsnackbarservice.openSncakbar(data.msg);
      },
      error:err=>{
        this._matsnackbarservice.openSncakbar(err.msg);
      }
    })
  }
 })
}

OnEdit(student:Istudent){
  this.studentService.EditSub$.next(student);
}

}
