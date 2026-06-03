import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from '../../models/product';
import { ProductService } from '../../service/product.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
IsInEditMode:boolean=false;
EditObj!:Iproduct;
@ViewChild('prodForm')prodForm!:NgForm
  constructor(private productService:ProductService,
    private _matsnackbar:SnackbarService
  ) { }

  ngOnInit(): void {
     this.onEdit();
  }

  onAddproduct(){
    if(this.prodForm.valid){
      let newObj:Iproduct={
        ...this.prodForm.value,
      productId:Date.now().toString()
      }
      this.prodForm.reset();
      this.productService.createProduct(newObj).subscribe({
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
    this.productService.EditObjSub$.subscribe({
      next:data=>{
        this.IsInEditMode=true;
        this.EditObj=data;
        this.prodForm.form.patchValue(this.EditObj)
      }
    })
  }

  onUpdate(){
    if(this.prodForm.valid){
    let Updated_obj:Iproduct={
      ...this.prodForm.value,
      productId:this.EditObj.productId
    }
    this.IsInEditMode=false;
    this.prodForm.reset();
    this.productService.onupadte(Updated_obj).subscribe({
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
