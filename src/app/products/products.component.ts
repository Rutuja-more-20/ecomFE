import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  products: any[] = [];

  constructor(private http: HttpClient, private cartService: CartService) {}

  ngOnInit(): void {
    this.http.get<any[]>('http://127.0.0.1:8000/getAllProducts/').subscribe(data => {
      this.products = data;
    });
  }

  addToCart(product: any): void {
    this.cartService.addToCart(product);  // ← use service
    alert(`${product.pname} added to cart!`);
  }
}
