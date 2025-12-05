import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-select-product',
  templateUrl: './select-product.html',
  styleUrls: ['./select-product.css'],
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class SelectProductComponent implements OnInit {
  products = [
    {
      name: 'Produkt 1',
      price: 20,
      stock: 5,
      quantity: 0,
      description: 'Opis produktu 1',
      image: 'https://via.placeholder.com/150',
    },
    {
      name: 'Produkt 2',
      price: 40,
      stock: 3,
      quantity: 0,
      description: 'Opis produktu 2',
      image: 'https://via.placeholder.com/150',
    },
    {
      name: 'Produkt 3',
      price: 30,
      stock: 8,
      quantity: 0,
      description: 'Opis produktu 3',
      image: 'https://via.placeholder.com/150',
    },
    {
      name: 'Produkt 4',
      price: 25,
      stock: 6,
      quantity: 0,
      description: 'Opis produktu 4',
      image: 'https://via.placeholder.com/150',
    },
  ];

  totalCost: number | null = null;

  constructor() {}

  ngOnInit(): void {}

  calculateTotal() {
    this.totalCost = this.products.reduce((total, product) => {
      return total + product.price * product.quantity;
    }, 0);
  }
}
