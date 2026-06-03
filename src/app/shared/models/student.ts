export interface Istudent{
    fname: string;
    lname: string;
    email: string;
    contact: string;
    stdid: string;
    isActive: boolean;
}

export interface IresStd{
 msg:string;
 data:Istudent;
}