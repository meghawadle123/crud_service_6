import { Injectable } from '@angular/core';
import { IresStd, Istudent } from '../models/student';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
studentsArr:Array<Istudent>= [
  {
    fname: "Megha",
    lname: "Wadle",
    email: "megha@gmail.com",
    contact: "9876543210",
    stdid: '101',
    isActive:true
  },
  {
    fname: "Rahul",
    lname: "Sharma",
    email: "rahul@gmail.com",
    contact: "9123456780",
    stdid: '102',
    isActive:false
  },
  {
    fname: "Priya",
    lname: "Patil",
    email: "priya@gmail.com",
    contact: "9988776655",
    stdid: '103',
    isActive:true
  }
];

EditSub$:Subject<Istudent>=new Subject();
  constructor() { }

  fetchAllstd():Observable<Istudent[]>{
    return of(this.studentsArr)
  }


  createStudent(student:Istudent):Observable<IresStd>{
    this.studentsArr.push(student);
    let res={
      msg:'the Student data is Added succesfully!!!',
      data:student
    }
    return of(res)
  }

  onRemove(id:string):Observable<IresStd>{
    let getindex=this.studentsArr.findIndex(t=>t.stdid===id);
    let removeItem=this.studentsArr.splice(getindex,1);
    let res={
      msg:'The Student is removed Succesffully!!!',
      data:removeItem[0]
    }
    return of(res)
  }

  onUpdate(student:Istudent):Observable<IresStd>{
    let getindex=this.studentsArr.findIndex(t=>t.stdid===student.stdid);
    this.studentsArr[getindex]=student;
    let res={
      msg:'the Student is updated succesfully',
      data:student
    }
    return of(res);
  }
}
