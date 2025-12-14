import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('order-card');
  recipe: string = "";
  orders: number = 0;
  mainIngredients : string = ""

  updatedRecipe(newName: string, newOrders: string, newIngredients: string){
    this.recipe = newName;
    this.orders = Number(newOrders);
    this.mainIngredients = newIngredients
}

}
