import { Component, HostBinding, Input, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'div[circulo]',
  imports: [],
  templateUrl: './circulo.html',
  styleUrl: './circulo.scss',
  encapsulation: ViewEncapsulation.None

})
export class Circulo {

  @HostBinding('class')
    get clazz(): Record<string, boolean> {
        return {
            'c-circulo': true,

        };
    }

}
