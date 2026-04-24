import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LucideAngularModule } from 'lucide-angular';
import { InventoryService } from '../../../core/services/inventory.service';

@Component({
  selector: 'app-inventory-form',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule, LucideAngularModule],
  templateUrl: './inventory-form.html',
  styleUrls: ['./inventory-form.css']
})
export class InventoryFormComponent implements OnInit {

  productForm: FormGroup;
  isEditMode = false;
  currentId: string | null = null;
  loading = false;

  categories = ['Mechanical', 'Electrical', 'Raw Materials', 'Tools', 'Safety'];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private inventoryService: InventoryService
    
  ) {
    this.productForm = this.fb.group({
      sku: ['', Validators.required],
      name: ['', Validators.required],
      category: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      quantity: ['', [Validators.required, Validators.min(0)]],
      description: [''],
      image: ['']
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.currentId = id;

      const item = this.inventoryService.getItems().find(i => i.id === id);

      if (item) {
        this.productForm.patchValue(item);
      } else {
        // if invalid id → go back
        this.router.navigate(['/inventory']);
      }
    }
  }

  onSubmit() {
    if (this.productForm.valid) {

      const formData = this.productForm.value;

      const status =
        formData.quantity > 10 ? 'In Stock' :
        formData.quantity > 0 ? 'Low Stock' :
        'Out of Stock';

      const itemData = {
        ...formData,
        status,
        lastUpdated: new Date().toISOString().split('T')[0]
      };

      if (this.isEditMode && this.currentId) {
        // UPDATE
        this.inventoryService.updateItem(this.currentId, itemData);
      } else {
        // ADD
        const newItem = {
          id: Date.now().toString(),
          ...itemData
        };
        this.inventoryService.addItem(newItem);
      }

      this.router.navigate(['/inventory']);
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result as string;
        this.productForm.patchValue({ image: base64String });
      };
      reader.readAsDataURL(file);
    }
  }

  onCancel() {
    this.router.navigate(['/inventory']);
  }
}