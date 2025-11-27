import { Component, Input } from '@angular/core';

@Component({
  selector: 'c-medidor',
  imports: [],
  templateUrl: './c-medidor.html',
  styleUrl: './c-medidor.scss',
})
export class CMedidor {
  @Input() tittle: string = '';
  @Input() content: string = '';
  @Input() versus1: string = '';
  @Input() versus2: string = '';
  @Input() percentage1: number = 0;
  @Input() percentage2: number = 0;
  
  

}
