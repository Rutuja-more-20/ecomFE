import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserData ,Product} from '../arrayex/arrayex.component';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent {
  users: any = [];
  userdata: any = new UserData('', '', 0, '','');
  message1: string = '';

  products: any = [];
  productdata: any = new Product('', 0, '',0,'');
  message2: string = '';

  constructor(private httpclient: HttpClient) {}

  getAllUsers() {
    this.httpclient.get("http://127.0.0.1:8000/getAllUsers/")
      .subscribe((array: any) => this.users = array);
  }

  getUser() {
    const username = this.userdata.username;
    this.httpclient.get("http://127.0.0.1:8000/getUser/" + username)
      .subscribe({
        next: (userdataobj: any) => this.userdata = userdataobj,
        error: () => this.message1 = "User not found"
      });
  }

  registeruser() {
    this.httpclient.post("http://127.0.0.1:8000/registeruser/", this.userdata)
      .subscribe({
        next: () => this.message1 = "Record added",
        error: () => this.message1 = "Failed to add user"
      });
  }

  deleteUser() {
    const username = this.userdata.username;
    this.httpclient.delete("http://127.0.0.1:8000/deleteUser/" + username)
      .subscribe({
        next: () => this.message1 = "Record deleted",
        error: () => this.message1 = "Failed to delete user"
      });
  }

  updateUser() {
    this.httpclient.put("http://127.0.0.1:8000/updateUser/", this.userdata)
      .subscribe({
        next: () => this.message1 = "Record updated",
        error: () => this.message1 = "Failed to update user"
      });
    }
      getAllProducts() {
        this.httpclient.get("http://127.0.0.1:8000/getAllProducts/")
          .subscribe((array: any) => this.products = array);
      }
    
      getProduct() {
        const productname = this.productdata.pname;
        this.httpclient.get("http://127.0.0.1:8000/getProduct/" + productname)
          .subscribe({
            next: (productdataobj: any) => this.productdata = productdataobj,
            error: () => this.message2 = "Product not found"
          });
      }
    
      addProduct() {
        this.httpclient.post("http://127.0.0.1:8000/addProduct/", this.productdata)
          .subscribe({
            next: () => this.message2 = "Record added",
            error: () => this.message2 = "Failed to add Product"
          });
      }
    
      deleteProduct() {
        const productname = this.productdata.pname;
        this.httpclient.delete("http://127.0.0.1:8000/deleteProduct/" + productname)
          .subscribe({
            next: () => this.message2 = "Record deleted",
            error: () => this.message2 = "Failed to delete Product"
          });
      }
    
      updateProduct() {
        this.httpclient.put("http://127.0.0.1:8000/updateProduct/", this.productdata)
          .subscribe({
            next: () => this.message2 = "Record updated",
            error: () => this.message2 = "Failed to update Product"
          });
      }
    
}
