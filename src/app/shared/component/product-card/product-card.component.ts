import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../../models/product';
import { ProductService } from '../../service/product.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {
prodArr:Array<Iproduct>=[];
  constructor(private _prodService:ProductService,
    private _matdialog:MatDialog,
    private _matsnackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.fechAllstd();
  }

  trackByfun(index:number,product:Iproduct){
    return product.productId;
  }

  fechAllstd(){
    this._prodService.FetchAllProd().subscribe({
      next:data=>{
        this.prodArr=data;
      }
    })
  }

  Onremove(id:string){
    let config=new MatDialogConfig();
    config.width='450px';
    config.disableClose=true;
    config.data='are You Sure?You Want to Remove it!!'
    let confirm=this._matdialog.open(GetconfirmComponent,config);
    confirm.afterClosed().subscribe({
      next:data=>{
       if(data){
         this._prodService.onRemove(data).subscribe({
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

  OnEdit(product:Iproduct){
    this._prodService.EditObjSub$.next(product);
  }
}
