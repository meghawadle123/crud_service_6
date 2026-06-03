import { Component, OnInit, ViewChild } from '@angular/core';
import { Istudent } from '../../models/student';
import { NgForm } from '@angular/forms';
import { StudentService } from '../../service/student.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {
IsInEditMode:boolean=false;

@ViewChild('stdForm')stdForm!:NgForm

editObj!:Istudent;
  constructor(private ServiceStd:StudentService,
    private _matsnackbar:SnackbarService
  ) { }

  ngOnInit(): void {
  this.onEdit();
  }


  OnStudentAdd(){
    if(this.stdForm.valid){
    let newObj:Istudent={
      ...this.stdForm.value,
      stdid:Date.now().toString()
    }
    this.stdForm.reset();
   this.ServiceStd.createStudent(newObj).subscribe({
    next:data=>{
      this._matsnackbar.openSncakbar(data.msg);
    },
    error:err=>{
      this._matsnackbar.openSncakbar(err.msg);

    }
   })

  }
  }

  onEdit(){
  this.ServiceStd.EditSub$.subscribe({
  next:data=>{
  this.IsInEditMode=true;
  this.editObj=data;
  this.stdForm.form.patchValue(this.editObj)
  }
  })
  }

  Onupdate(){
    if(this.stdForm.valid){
    let Updated_obj:Istudent={
      ...this.stdForm.value,
      stdid:this.editObj.stdid
    }
    this.IsInEditMode=false;
    this.stdForm.reset();
    this.ServiceStd.onUpdate(Updated_obj).subscribe({
      next:data=>{
        this._matsnackbar.openSncakbar(data.msg);
      },
      error:err=>{
        this._matsnackbar.openSncakbar(err.msg);
      }
    })
  }
  }

}
