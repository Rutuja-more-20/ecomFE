import { Component } from '@angular/core';

@Component({
  selector: 'app-arrayex',
  templateUrl: './arrayex.component.html',
  styleUrls: ['./arrayex.component.css']
})
export class ArrayexComponent {
  userdata1= new UserData("john","john@gmail.com",87896,"john123","user")
  userdata2=new UserData("blake","blake@gmail.com",6789545,"blake123","user")
  p1=new Product("laptop",50000,
  "HP 15, 13th Gen Intel Core i5-1334U Laptop (16GB DDR4,512GB SSD) Anti-Glare, Micro-edge,15.6''/39.6cm, FHD, Win11,M365,Office24, Silver,1.59kg, Iris Xe Graphics, FHD Camera w/privacy shutter, fd0577TU",
  50,"https://th.bing.com/th/id/OIP.TmdVZty6FfKab0vUeFwvaAHaEm?w=282&h=180&c=7&r=0&o=7&pid=1.7&rm=3")
  users=[this.userdata1,this.userdata2]
  products=[this.p1]
}
export class UserData
{
  username:string
  email:string
  mobno:number
  password:string
  usertype:string
  

  constructor(username:string,email:string,mobno:number,password:string,usertype:string)
  {
           this.username=username
           this.email=email
           this.mobno=mobno
           this.password=password
           this.usertype=usertype
           
  }
}
export class Product
{
    pname:string
    price:number
    description:string
    stock:number
    img_url:string

    constructor(pname:string,
      price:number,
      description:string
      ,stock:number
      ,img_url:string)
    {
             this.pname=pname
             this.price=price
             this.description=description
             this.stock=stock
             this. img_url= img_url
             
    }
}

