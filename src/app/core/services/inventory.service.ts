import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class InventoryService {

  private key = 'inventoryItems';
  private items: any[] = [];

  constructor() {
    this.load();
  }


  private load() {
    const data = localStorage.getItem(this.key);
    this.items = data ? JSON.parse(data) : [];
  }

  getItems() {
    return [...this.items];
  }

  addItem(item: any) {
    this.items.push(item);
    this.save();
  }

  deleteItem(id: string) {
    this.items = this.items.filter(i => i.id !== id);
    this.save();
  }

  updateItem(id: string, updatedData: any) {
    const index = this.items.findIndex(i => i.id === id);
    if (index !== -1) {
      this.items[index] = { id, ...updatedData };
      this.save();
    }
  }

  private save() {
    localStorage.setItem(this.key, JSON.stringify(this.items));
  }
}