import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { NavbarComponent } from '../../../shared/components/navbar/navbar';
import { InventoryService } from '../../../core/services/inventory.service';

@Component({
  selector: 'app-inventory-list',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent, FormsModule, LucideAngularModule],
  templateUrl: './inventory-list.html',
  styleUrls: ['./inventory-list.css']
})
export class InventoryListComponent implements OnInit {

  products: any[] = [];
  filteredProducts: any[] = [];
  searchTerm = '';

  constructor(
    private router: Router,
    private inventoryService: InventoryService
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.products = this.inventoryService.getItems();
    this.filterProducts();
  }

  filterProducts() {
    this.filteredProducts = this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  editProduct(id: string) {
    this.router.navigate(['/inventory/edit', id]);
  }

  deleteProduct(id: string) {
    this.inventoryService.deleteItem(id);
    this.loadProducts();
  }
  confirmDelete(id: string) {
  if (confirm('Are you sure you want to delete this item?')) {
    this.deleteProduct(id);
  }
}
  addProduct() {
    this.router.navigate(['/inventory/add']);
  }

  getStatusClass(status: string) {
    switch(status) {
      case 'In Stock': return 'bg-success';
      case 'Low Stock': return 'bg-warning';
      case 'Out of Stock': return 'bg-error';
      default: return '';
    }
  }
}