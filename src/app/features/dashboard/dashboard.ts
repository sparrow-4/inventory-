import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  LucideAngularModule,
  Package,
  AlertTriangle,
  TrendingUp,
  XCircle
} from 'lucide-angular';

import { InventoryService } from '../../core/services/inventory.service';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, LucideAngularModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashbord.css']
})
export class DashboardComponent implements OnInit {

  stats: any[] = [];
  items: any[] = [];

  constructor(private inventoryService: InventoryService) { }

  ngOnInit() {
    const data = this.inventoryService.getItems();
    this.items = data;
    this.calculateStats(data);
  }

  calculateStats(items: any[]) {

    const total = items.length;

    const lowStock = items.filter(i => i.quantity > 0 && i.quantity <= 10).length;

    const outOfStock = items.filter(i => i.quantity === 0).length;

    const totalValue = items.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);

    this.stats = [
      { label: 'Total Products', value: total, icon: 'package' },
      { label: 'Low Stock', value: lowStock, icon: 'alert-triangle' },
      { label: 'Out of Stock', value: outOfStock, icon: 'x-circle' },
      { label: 'Inventory Value', value: `₹${totalValue.toLocaleString('en-IN')}`, icon: 'indian-rupee' }
    ];
  }
}