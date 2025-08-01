import {Component, inject, OnInit} from '@angular/core';
import {ProductCardComponent} from '../product-card/product-card.component';
import {Product} from '../../models/product';
import {ProductService} from '../../services/product/product.service';
import {LoaderComponent} from '../loader/loader.component';
import {ToastComponent} from '../toast/toast.component';
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    ProductCardComponent,
    LoaderComponent,
    ToastComponent,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})

export class ProductListComponent implements OnInit {

  isLoading: boolean = true;
  isToastVisible: boolean = false;
  toastDuration: number = 2000;
  toastMessage: string = '';

  searchForm: FormGroup;
  isSubmitted: boolean = false;

  products: Product[] = [];

  private productService: ProductService = inject(ProductService);

  constructor(private formBuilder: FormBuilder) {
    this.searchForm = this.formBuilder.group({
      search: [''],
      filterOnSale: [false],
      filterCategory: ['']
    });
  }

  ngOnInit(): void {
    this.displayProducts();
    this.searchForm.valueChanges.subscribe(() => {
      this.displayProducts();
    });
  }

  onAddToCart(product: Product): void {
    this.toastMessage = `1x ${product.title} ajouté au panier !`;
    this.isToastVisible = true;
    setTimeout(() => this.isToastVisible = false, this.toastDuration);
    console.log("Produit ajouté au panier :", product);
  }

  private displayProducts(): void {
    this.isLoading = true;
    const searchValue = this.searchForm.get('search')?.value?.toLowerCase() || '';
    const filterOnSale = this.searchForm.get('filterOnSale')?.value;
    const filterCategory = this.searchForm.get('filterCategory')?.value;

    this.productService.getAll().subscribe(products => {
      let filteredProducts = products;

      if (searchValue) {
        filteredProducts = filteredProducts.filter(product =>
          product.title.toLowerCase().includes(searchValue)
        );
      }

      if (filterOnSale) {
        filteredProducts = filteredProducts.filter(product => product.discountPercent > 0);
      }



      this.products = filteredProducts;
      this.isLoading = false;
    });
  }
}
