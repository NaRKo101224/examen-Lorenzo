import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CTargeta } from "./components/ui/c-targeta/c-targeta";
import { CMedidor } from "./components/ui/c-medidor/c-medidor";
import { Circulo } from "./components/ui/circulo/circulo";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CTargeta, CMedidor, Circulo],
  templateUrl: './app-main.html',
  styleUrl: './app-main.scss'
})
export class AppMain {
  protected readonly title = signal('ARubioEx');
}
